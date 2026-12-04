// Adapter for the existing endy-vision/1 text transport.
const PROTOCOL='endy-vision/1';
const DEFAULT_URL='https://null.perchance.org/endy-vision-bridge';
const DEFAULT_ORIGIN='https://0e9e56f3b9527e3ff41cf059267fc744.perchance.org';
function isDescendant(candidate,parent,depth=0){
  if(!candidate||!parent||depth>8)return false;
  if(candidate===parent)return true;
  try{for(let i=0;i<parent.length;i++)if(isDescendant(candidate,parent.frames[i],depth+1))return true}catch{}
  return false;
}
export class PerchanceProvider{
  constructor({url=DEFAULT_URL,origin=DEFAULT_ORIGIN,host=globalThis.window}={}){
    if(new URL(url).protocol!=='https:'||new URL(origin).origin!==origin||new URL(origin).protocol!=='https:')throw Error('Invalid bridge URL or origin');
    Object.assign(this,{url,origin,host,connected:false,popup:null,peer:null,session:null,pending:null,connecting:null});
    this.onMessage=e=>this.receive(e);
    host.addEventListener('message',this.onMessage);
  }
  connect(){
    if(this.connected&&!this.popup?.closed)return Promise.resolve();
    if(this.connecting)return Promise.reject(Error('Bridge is already connecting'));
    this.disconnect();
    this.popup=this.host.open(this.url,'_blank','popup,width=780,height=700');
    if(!this.popup)return Promise.reject(Error('Popup blocked'));
    this.session=this.host.crypto.randomUUID();
    return new Promise((resolve,reject)=>{
      this.connecting={resolve,reject,timer:this.host.setTimeout(()=>this.disconnect(Error('Bridge handshake timeout')),60000)};
      this.poll=this.host.setInterval(()=>{if(this.popup?.closed)this.disconnect(Error('Bridge window closed'))},1000);
    });
  }
  receive(event){
    const d=event.data;
    if(!this.popup||!this.session||event.origin!==this.origin||!d||d.protocol!==PROTOCOL)return;
    if(d.type==='ready'&&this.connecting&&(!this.peer||this.peer===event.source)&&isDescendant(event.source,this.popup)){
      this.peer=event.source;
      try{this.peer.postMessage({protocol:PROTOCOL,type:'hello',session:this.session},this.origin)}catch(e){this.disconnect(e)}
      return;
    }
    if(!this.peer||event.source!==this.peer||d.session!==this.session)return;
    if(d.type==='helloAck'&&this.connecting){
      if(d.mock){this.disconnect(Error('Bridge is running in simulation mode'));return}
      const c=this.connecting;this.connecting=null;this.host.clearTimeout(c.timer);this.connected=true;c.resolve();return;
    }
    if(!this.pending||d.id!==this.pending.id||!['result','error'].includes(d.type))return;
    const p=this.pending;this.pending=null;this.host.clearTimeout(p.timer);
    if(d.mock)p.reject(Error('Simulated response rejected'));
    else if(d.type==='error')p.reject(Error('Bridge error: '+String(d.error||'unknown')));
    else if(typeof d.text!=='string')p.reject(Error('Invalid text response'));
    else p.resolve(d.text);
  }
  generate(instruction){
    if(!this.connected||!this.peer||this.popup?.closed)return Promise.reject(Error('Bridge is not connected'));
    if(this.pending)return Promise.reject(Error('Request in progress'));
    if(typeof instruction!=='string'||!instruction.trim()||instruction.length>10000)return Promise.reject(Error('Invalid bridge instruction'));
    return new Promise((resolve,reject)=>{
      const id=this.host.crypto.randomUUID();
      this.pending={id,resolve,reject,timer:this.host.setTimeout(()=>this.disconnect(Error('Request timed out; reconnect before trying again')),180000)};
      try{this.peer.postMessage({protocol:PROTOCOL,session:this.session,id,type:'request',kind:'text',instruction,image:null},this.origin)}
      catch(e){this.disconnect(e)}
    });
  }
  disconnect(error=Error('Bridge disconnected')){
    this.connected=false;this.peer=null;this.session=null;this.host.clearInterval(this.poll);
    if(this.connecting){const c=this.connecting;this.connecting=null;this.host.clearTimeout(c.timer);c.reject(error)}
    if(this.pending){const p=this.pending;this.pending=null;this.host.clearTimeout(p.timer);p.reject(error)}
    if(this.popup&&!this.popup.closed)this.popup.close();
    this.popup=null;
  }
  dispose(){this.disconnect();this.host.removeEventListener('message',this.onMessage)}
}
