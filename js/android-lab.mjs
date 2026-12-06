import {validateKB,lookup} from './android-engine.mjs';
const $=id=>document.getElementById(id);
let kb;
const node=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n};
const link=(text,url)=>{const a=node('a',text);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a};
function show(c){
 const t=kb.tools.find(x=>x.id===c.tool),box=node('article','','answer');
 box.append(node('span',c.kind==='overlap'?'CONFINE / SOVRAPPOSIZIONE':c.kind==='architecture'?'SPECIFICA PROGETTUALE':'SCHEDA TECNICA','tag'),node('h3',c.title),node('p',c.answer));
 if(c.kind!=='system'){box.append(node('p',t.name+' · '+t.state,'muted'));if(t.url)box.append(link('Apri '+t.name+' (pagina da verificare)',t.url));if(t.source)box.append(link('Sorgente verificato',t.source));if(c.tool==='outfit')box.append(link('Apri Character Studio (alternativa)',kb.tools.find(x=>x.id==='character').url))}
 box.append(node('small','Riferimento: '+(c.kind==='architecture'||c.kind==='overlap'?kb.architecture:c.kind==='system'?'Android Engine 0.1.0':t.source?'Sorgente UI · '+t.revision.slice(0,8):kb.architecture)));
 $('results').append(box);
}
function ask(q){
 const r=lookup(kb,q);$('results').replaceChildren();$('query').value=q;
 $('diagnostic').textContent='Esito: '+r.status+' · '+r.matches.length+' schede · Nessuna chiamata AI';
 const messages={empty:'Specificare una richiesta tecnica.',greeting:'3ND-RY online. Specificare la richiesta tecnica.',personal:'Modulo personale non installato. Assistenza tecnica disponibile.',unknown:'Nessuna procedura verificata per questa richiesta. Selezionare un argomento dall’elenco.',ambiguous:'Più argomenti rilevati. Selezionare la scheda pertinente.'};
 if(messages[r.status])$('results').append(node('p',messages[r.status]));
 if(r.status==='match')show(r.matches[0]);
 if(r.status==='ambiguous')for(const c of r.matches){const b=node('button',c.title);b.onclick=()=>{$('results').replaceChildren();show(c)};$('results').append(b)}
}
try{
 const response=await fetch('./android/knowledge.json');if(!response.ok)throw Error('Knowledge base HTTP '+response.status);kb=validateKB(await response.json());
 $('status').textContent='SYSTEM ONLINE · '+kb.cards.length+' schede · '+kb.version;
 for(const t of kb.tools){const box=node('article','','tool');box.append(node('h3',t.name),node('small',t.state),node('p',t.summary));if(t.url)box.append(link('Apri strumento (pagina da verificare)',t.url));if(t.source)box.append(link('Sorgente verificato',t.source));for(const c of kb.cards.filter(x=>x.tool===t.id)){const b=node('button',c.title);b.onclick=()=>{$('results').replaceChildren();show(c);$('diagnostic').textContent='Scheda selezionata: '+c.id;$('results').scrollIntoView({block:'nearest'})};box.append(b)}$('tools').append(box)}
 $('query').disabled=false;$('send').disabled=false;
 document.querySelector('form').onsubmit=e=>{e.preventDefault();ask($('query').value)};
 for(const b of document.querySelectorAll('[data-query]')){b.disabled=false;b.onclick=()=>ask(b.dataset.query)}
}catch(e){$('status').textContent='KNOWLEDGE OFFLINE · '+e.message}
