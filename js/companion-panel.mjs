import {validateKB,lookup} from './android-engine.mjs';
import {BehavioralCore,STATES} from './android-behavior.mjs';
import {acceptEnvelope,envelope,contextAnswer} from './companion-channel.mjs';
const $=id=>document.getElementById(id);
let kb,context=null,lastSeq=-1,idle;
const firmware=new BehavioralCore();
const params=new URLSearchParams(location.hash.slice(1)),origin=params.get('parentOrigin'),session=params.get('session');
// Only a host explicitly specified by the embedding URL may send the minimal snapshot.
// Prototype permits exact HTTP(S) origins for local lab and future integration tests.
const validOrigin=(()=>{try{const u=new URL(origin);return u.origin===origin&&['https:','http:'].includes(u.protocol)}catch{return false}})();
const embedded=window.parent!==window&&validOrigin&&typeof session==='string'&&/^[a-f0-9-]{36}$/i.test(session);
function hello(){if(embedded)window.parent.postMessage(envelope(session,'hello',0),origin)}
if(embedded)window.addEventListener('message',event=>{
 const d=acceptEnvelope(event,{origin,peer:window.parent,session,types:['probe','context']});if(!d)return;
 if(d.type==='probe'){hello();return}
 if(d.seq<=lastSeq)return;lastSeq=d.seq;context=d.context;
 window.parent.postMessage(envelope(session,'ack',d.seq),origin);
});
function face(state){const s=STATES[state]||STATES.neutral;$('avatar').src='./android/assets/'+s.portrait+'.webp';$('avatar').alt='3ND-RY';}
function touch(){clearTimeout(idle);idle=setTimeout(()=>face('standby'),45000)}
function line(text){const p=document.createElement('p');p.textContent=text;$('answer').append(p)}
function card(c){$('answer').replaceChildren();line(c.answer);const t=kb.tools.find(x=>x.id===c.tool);if(t?.url&&c.kind!=='system'){const a=document.createElement('a');a.textContent='Apri '+t.name;a.href=t.url;a.target='_blank';a.rel='noopener noreferrer';$('answer').append(a)}face('satisfied');touch()}
function ask(q){
 $('answer').replaceChildren();
 const specific=contextAnswer(q,context);
 if(specific){line(specific);face('satisfied');touch();return}
 if(!kb){line('Documentazione indisponibile. Riprova ricaricando il pannello.');face('alarm');return}
 const r=lookup(kb,q),b=firmware.respond(q,r);face(b.state);line(b.line);
 if(r.status==='match')card(r.matches[0]);
 if(r.status==='ambiguous')for(const c of r.matches){const button=document.createElement('button');button.textContent=c.title;button.onclick=()=>card(c);$('answer').append(button)}
 touch();
}
document.querySelector('form').onsubmit=e=>{e.preventDefault();const q=$('query').value.trim();if(!q)return;$('query').value='';ask(q)};
hello();
try{const r=await fetch('./android/knowledge.json');if(!r.ok)throw Error('HTTP '+r.status);kb=validateKB(await r.json());line('Unità operativa. Come posso assisterti?');face('neutral')}catch{line('Documentazione indisponibile.');face('alarm')}
touch();window.addEventListener('pagehide',()=>clearTimeout(idle),{once:true});
