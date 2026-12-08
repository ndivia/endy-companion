// Independent, experimental, read-only assistance protocol. Not the Card protocol.
export const CHANNEL='endy-companion/0.1';
export const STUDIOS=Object.freeze(['image','character','idea','style','vision']);
const MODES=['unknown','free','card'];
const STATUS=['ready','busy','error','unknown'];
const WARNINGS=['zero-subjects','unbound-subjects','bridge-unavailable'];
const keys=(o,allowed)=>!!o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).every(k=>allowed.includes(k));
export function validateContext(x){
 if(!keys(x,['studio','version','mode','status','subjectCount','characterCount','warnings'])||!STUDIOS.includes(x.studio)||typeof x.version!=='string'||!/^[a-zA-Z0-9._ -]{1,48}$/.test(x.version)||!MODES.includes(x.mode)||!STATUS.includes(x.status))return null;
 const count=n=>n===null||Number.isSafeInteger(n)&&n>=0;
 if(!count(x.subjectCount)||!count(x.characterCount)||!Array.isArray(x.warnings)||x.warnings.length>WARNINGS.length||new Set(x.warnings).size!==x.warnings.length||x.warnings.some(w=>!WARNINGS.includes(w)))return null;
 if(x.studio!=='image'&&(x.mode!=='unknown'||x.subjectCount!==null||x.characterCount!==null||x.warnings.some(w=>w!=='bridge-unavailable')))return null;
 if(x.studio==='image'&&x.mode!=='card'&&(x.subjectCount!==null||x.characterCount!==null||x.warnings.some(w=>w!=='bridge-unavailable')))return null;
 if(x.warnings.includes('zero-subjects')&&x.subjectCount!==0)return null;
 return {...x,warnings:[...x.warnings]};
}
export function acceptEnvelope(event,{origin,peer,session,types}){
 if(typeof origin!=='string'||!origin||origin==='null'||origin==='*'||!peer||event.origin!==origin||event.source!==peer)return null;
 const d=event.data;
 if(!keys(d,['channel','session','type','seq','context'])||d.channel!==CHANNEL||d.session!==session||typeof session!=='string'||!session||!types.includes(d.type)||!Number.isSafeInteger(d.seq)||d.seq<0)return null;
 if(d.type==='context'){const context=validateContext(d.context);return context?{...d,context}:null}
 if(Object.hasOwn(d,'context'))return null;
 return {...d};
}
export function envelope(session,type,seq,context){
 return {channel:CHANNEL,session,type,seq,...(type==='context'?{context}:{})};
}
export function contextAnswer(query,context){
 const q=String(query).normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 if(/^(?:dove sono|studio attivo|quale studio|stato|stato dello studio|che strumento sto usando)$/.test(q)){
  if(!context)return 'Nessuno Studio collegato. Assistenza generale disponibile.';
  const name=context.studio[0].toUpperCase()+context.studio.slice(1);
  const state={ready:'pronto',busy:'occupato',error:'errore segnalato',unknown:'stato non disponibile'}[context.status];
  return name+' Studio · '+context.version+' · '+state+'.';
 }
 if(context?.studio==='image'&&context.mode==='card'&&/^(?:perche non vedo i personaggi|personaggi non appaiono|personaggi non inclusi|zero soggetti|perche mancano i personaggi)$/.test(q)){
  if(context.subjectCount===0)return 'La scena prevede zero soggetti'+(context.characterCount===null?'':'; personaggi caricati: '+context.characterCount)+'. I contributi Character non saranno inclusi. Nessun dato viene cancellato.';
  if(context.subjectCount===null)return 'Il numero dei soggetti non è definito: non equivale a zero. Verifica la composizione in Image Studio.';
 }
 return null;
}
