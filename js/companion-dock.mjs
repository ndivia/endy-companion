// Host-side reusable dock. The parent owns layout, child owns assistance.
// Prototype: exact trusted companion URL, no host mutation or arbitrary actions.
import {validateContext,acceptEnvelope,envelope} from './companion-channel.mjs';
export function mountCompanion(root,{url=new URL('../companion-panel.html',import.meta.url),initialContext}={}){
 const target=new URL(url,location.href);
 if(target.origin!==new URL(import.meta.url).origin||!['https:','http:'].includes(target.protocol)||location.origin==='null')throw Error('Unsupported companion origin');
 let current=validateContext(initialContext);if(!current)throw Error('Invalid initial context');
 const session=crypto.randomUUID(),origin=target.origin;
 target.hash=new URLSearchParams({parentOrigin:location.origin,session}).toString();
 let seq=0,ready=false,acked=-1,mode='mini',destroyed=false;
 const el=(tag,txt)=>{const n=document.createElement(tag);if(txt)n.textContent=txt;return n};
 const bar=el('div'),frame=el('iframe'),avatar=el('img'),label=el('span','3ND-RY'),toggle=el('button','Apri'),hide=el('button','Nascondi'),recall=el('button','Companion');
 root.replaceChildren(bar,frame,recall);root.style.cssText='display:block;flex:none;min-width:0;background:#1b2633;color:#e6edf5;border-top:1px solid #364858;font:14px system-ui;';
 bar.style.cssText='display:flex;align-items:center;gap:8px;min-height:50px;padding:4px 10px;box-sizing:border-box;';
 avatar.src=new URL('../android/assets/friendly.webp',import.meta.url).href;avatar.alt='';avatar.width=42;avatar.height=40;avatar.style.cssText='object-fit:contain;border-radius:6px;background:white';
 label.style.flex='1';bar.append(avatar,label,toggle,hide);
 for(const b of [toggle,hide,recall]){b.type='button';b.style.cssText='font:inherit;color:inherit;background:#243342;border:1px solid #526478;border-radius:6px;padding:6px 10px;cursor:pointer';}
 frame.title='ENDY Companion';frame.style.cssText='width:100%;height:min(250px,40dvh);border:0;display:block;';frame.setAttribute('referrerpolicy','no-referrer');
 function layout(next){mode=next;bar.hidden=next==='hidden';bar.style.display=bar.hidden?'none':'flex';recall.hidden=next!=='hidden';recall.style.display=recall.hidden?'none':'inline-block';frame.hidden=next!=='open';frame.style.display=frame.hidden?'none':'block';toggle.textContent=next==='open'?'Riduci':'Apri';toggle.setAttribute('aria-expanded',String(next==='open'));}
 function send(){if(ready&&!destroyed){seq++;frame.contentWindow.postMessage(envelope(session,'context',seq,current),origin);}}
 function receive(e){const d=acceptEnvelope(e,{origin,peer:frame.contentWindow,session,types:['hello','ack']});if(!d||destroyed)return;if(d.type==='hello'&&d.seq===0){ready=true;send()}else if(d.type==='ack'&&d.seq===seq)acked=d.seq;}
 const reload=()=>{ready=false;acked=-1;frame.contentWindow?.postMessage(envelope(session,'probe',0),origin)};
 window.addEventListener('message',receive);frame.addEventListener('load',reload);frame.src=target.href;
 toggle.onclick=()=>layout(mode==='open'?'mini':'open');hide.onclick=()=>layout('hidden');recall.onclick=()=>layout('mini');layout('mini');
 return {setContext(next){const x=validateContext(next);if(!x)throw Error('Invalid context');current=x;send()},get connection(){return ready&&acked===seq?'acknowledged':ready?'waiting':'unconnected'},destroy(){destroyed=true;window.removeEventListener('message',receive);frame.removeEventListener('load',reload);root.replaceChildren();}};
}
