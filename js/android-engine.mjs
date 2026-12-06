// Deterministic assistance; no inference, external calls or personal memory.
export const normalize=s=>String(s??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const contains=(q,p)=>(' '+q+' ').includes(' '+p+' ');
const personal=/^(?:come stai|chi sei|quanti anni hai|ti piaccio|mi ami|ti ricordi di me|dove vivi|cosa ti piace|come ti chiami|come va|sei arrabbiata|are you|how are you|do you love me)(?: |$)/;
export function validateKB(k){
 if(!k||!Array.isArray(k.tools)||!Array.isArray(k.cards)||!k.version)throw Error('Invalid knowledge base');
 const ids=new Set(k.tools.map(t=>t.id)),cids=new Set();
 if(ids.size!==k.tools.length)throw Error('Duplicate tool');
 for(const t of k.tools){if(!t.id||!t.name||!t.summary||!t.state)throw Error('Invalid tool');for(const url of [t.url,t.source])if(url!==null&&(typeof url!=='string'||!/^https:\/\/(?:ndivia\.github\.io|github\.com\/ndivia)\/[a-zA-Z0-9._/-]+$/.test(url)))throw Error('Invalid URL')}
 for(const c of k.cards){if(cids.has(c.id)||!ids.has(c.tool)||!c.id||!c.title||!c.answer||!Array.isArray(c.aliases)||!c.aliases.length||c.aliases.some(a=>!normalize(a)))throw Error('Invalid card');cids.add(c.id)}
 return k;
}
export function lookup(k,input){
 const q=normalize(input);if(!q)return {status:'empty',matches:[]};
 if(/^(ciao|hello|hi|salve|buongiorno|buonasera)$/.test(q))return {status:'greeting',matches:[]};
 const ranked=k.cards.map(c=>{const hits=[...new Set(c.aliases.map(normalize))].filter(a=>contains(q,a));const score=hits.reduce((m,a)=>Math.max(m,a.split(' ').length*3+(a===q?4:0)),0);return {card:c,score}}).filter(x=>x.score).sort((a,b)=>b.score-a.score||a.card.id.localeCompare(b.card.id));
 if(personal.test(q)&&!ranked.some(x=>x.score>=6))return {status:'personal',matches:[]};
 if(!ranked.length)return {status:'unknown',matches:[]};
 const best=ranked[0].score;const matches=ranked.filter(x=>x.score===best).map(x=>x.card);
 return {status:matches.length===1?'match':'ambiguous',matches};
}
