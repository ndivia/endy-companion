import {validateKB,lookup} from './android-engine.mjs';
import {BehavioralCore,STATES} from './android-behavior.mjs';
const $=id=>document.getElementById(id);
let kb,idleTimer;
const firmware=new BehavioralCore();
const portraitBase='./android/assets/';
function setState(id){
 const s=STATES[id]||STATES.neutral;
 $('avatar').src=portraitBase+s.portrait+'.webp';$('avatar').alt='3ND-RY — '+s.label;
 $('state').textContent=s.icon+' '+s.label;$('state').dataset.state=id;
}
function touch(){clearTimeout(idleTimer);if(kb)idleTimer=setTimeout(()=>setState('standby'),45000)}
function notice(reply){setState(reply.state);$('results').append(node('p',reply.line,'robot-line'));touch()}

const node=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n};
const link=(text,url)=>{const a=node('a',text);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a};
function show(c){
 const t=kb.tools.find(x=>x.id===c.tool),box=node('article','','answer');
 box.append(node('span',c.kind==='overlap'?'CONFINE / SOVRAPPOSIZIONE':c.kind==='architecture'?'SPECIFICA PROGETTUALE':'SCHEDA TECNICA','tag'),node('h3',c.title),node('p',c.answer));
 if(c.kind!=='system'){box.append(node('p',t.name+' · '+t.state,'muted'));if(t.url)box.append(link('Apri '+t.name+' (pagina da verificare)',t.url));if(t.source)box.append(link('Sorgente verificato',t.source));if(c.tool==='outfit')box.append(link('Apri Character Studio (alternativa)',kb.tools.find(x=>x.id==='character').url))}
 box.append(node('small','Riferimento: '+(c.kind==='architecture'||c.kind==='overlap'?kb.architecture:c.kind==='system'?'Android Engine 0.1.0':t.source?'Sorgente UI · '+t.revision.slice(0,8):kb.architecture)));
 $('results').append(box);
}
function selectCard(c){$('results').replaceChildren();notice(firmware.event('selected'));show(c);$('diagnostic').textContent='Scheda selezionata: '+c.id;}
function ask(q){
 $('results').replaceChildren();$('query').value=q;setState('thinking');
 try{
  const r=lookup(kb,q), reply=firmware.respond(q,r);notice(reply);
  $('diagnostic').textContent='Esito: '+r.status+' · Routine: '+reply.group+' · '+r.matches.length+' schede · Nessuna chiamata AI';
  if(r.status==='match')show(r.matches[0]);
  if(r.status==='ambiguous')for(const c of r.matches){const b=node('button',c.title);b.onclick=()=>selectCard(c);$('results').append(b)}
 }catch(e){notice(firmware.event('alarm'));$('diagnostic').textContent=e.message;}
}
setState('thinking');
try{
 const response=await fetch('./android/knowledge.json');if(!response.ok)throw Error('Knowledge base HTTP '+response.status);kb=validateKB(await response.json());
 $('status').textContent='SYSTEM ONLINE · '+kb.cards.length+' schede · KB '+kb.version+' · Firmware 0.1.0';setState('neutral');touch();
 for(const t of kb.tools){const box=node('article','','tool');box.append(node('h3',t.name),node('small',t.state),node('p',t.summary));if(t.url)box.append(link('Apri strumento (pagina da verificare)',t.url));if(t.source)box.append(link('Sorgente verificato',t.source));for(const c of kb.cards.filter(x=>x.tool===t.id)){const b=node('button',c.title);b.onclick=()=>{selectCard(c);$('results').scrollIntoView({block:'nearest'})};box.append(b)}$('tools').append(box)}
 $('query').disabled=false;$('send').disabled=false;
 document.querySelector('form').onsubmit=e=>{e.preventDefault();ask($('query').value)};
 for(const b of document.querySelectorAll('[data-query]')){b.disabled=false;b.onclick=()=>ask(b.dataset.query)}
 $('sarcasm').disabled=false;$('sarcasm').onchange=()=>{firmware.sarcasm=$('sarcasm').checked;touch()};
 for(const [id,s] of Object.entries(STATES)){const o=node('option',s.label);o.value=id;$('preview').append(o)}
 $('preview').disabled=false;$('preview').onchange=()=>{setState($('preview').value);touch()};
 $('query').addEventListener('input',()=>{if($('state').dataset.state==='standby')setState('neutral');touch()});
 window.addEventListener('pagehide',()=>clearTimeout(idleTimer),{once:true});
}catch(e){setState('alarm');$('status').textContent='KNOWLEDGE OFFLINE · '+e.message}
