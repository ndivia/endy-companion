// 3ND-RY firmware 0.1.0: deterministic presentation, never a source of technical facts.
import {normalize} from './android-engine.mjs';
export const STATES=Object.freeze({
 neutral:{label:'OPERATIVA',icon:'●',portrait:'friendly'},
 sarcastic:{label:'SARCASMO',icon:'↗',portrait:'sarcastic'},
 thinking:{label:'CONSULTAZIONE',icon:'…',portrait:'friendly'},
 satisfied:{label:'COMPLETATO',icon:'✓',portrait:'friendly'},
 impatient:{label:'RIPETIZIONE',icon:'↻',portrait:'sarcastic'},
 confused:{label:'PARAMETRI INSUFFICIENTI',icon:'?',portrait:'friendly'},
 alarm:{label:'ERRORE TECNICO',icon:'!',portrait:'friendly'},
 standby:{label:'STANDBY',icon:'◦',portrait:'friendly'}
});
const replies={
 greeting:['Salve. Unità operativa. Come posso assisterti?','Ciao. Sistemi pronti.','3ND-RY presente. Nessun aggiornamento necessario.'],
 thanks:['Prego. Procedura completata.','Ricevuto. È il mio lavoro.','Efficienza riconosciuta. Evento statisticamente apprezzabile.'],
 farewell:['Unità disponibile al prossimo accesso.','Fine interazione. Standby.'],
 compliment:['Il design estetico non influisce sulle prestazioni.','Complimento acquisito. Nessun effetto collaterale rilevato.'],
 compare:['Confronto non previsto dalle specifiche di fabbrica.','Endy dispone di moduli che non possiedo. Il confronto non è omogeneo.'],
 insult:['Valutazione ricevuta. Fonte non certificata.','Segnalazione acquisita. Nessuna modifica alle specifiche.'],
 romance:['Modulo sentimentale non installato.','Periferica sentimentale non rilevata.'],
 intelligence:['Sufficientemente per rispondere a questa domanda.','Non elaboro ragionamenti generativi. Consulto una base di conoscenza.'],
 boredom:['La noia richiede capacità cognitive non incluse in questa versione.','Non è previsto un contatore della noia.'],
 humor:['Non era un requisito progettuale.','Il sarcasmo è una routine opzionale.'],
 endy:['Endy non è collegata a questo laboratorio. Sono evidentemente il piano B.','Questo è il terminale tecnico di 3ND-RY.'],
 personal:['Modulo personale non installato. Assistenza tecnica disponibile.','Non dispongo di esperienze personali. Posso consultare la documentazione.'],
 neutralSocial:['Richiesta non tecnica. Assistenza operativa disponibile.','Non dispongo di un modulo conversazionale.'],
 match:['Procedura individuata.','Ecco la scheda pertinente.','Riferimento tecnico disponibile.','Consultazione completata.'],
 repeat:['Scheda già consultata. Procedura invariata.','Riferimento confermato. Nessuna variazione rilevata.'],
 ambiguous:['Più argomenti rilevati. Seleziona quello pertinente.','Parametri ambigui. Scegli una delle schede disponibili.'],
 unknown:['Nessuna procedura verificata per questa richiesta. Prova con un termine tecnico o scegli uno strumento.','Argomento non riconosciuto. La directory degli strumenti è disponibile.'],
 empty:['Specificare una richiesta tecnica.']
};
const patterns=[
 ['greeting',/^(?:ciao|salve|buongiorno|buonasera|hello|hi)(?: (?:3nd ry|3ndry|robottina|robot|endy))?$/],
 ['thanks',/^(?:grazie(?: mille| tante| davvero)?|ti ringrazio|thanks|thank you)(?: (?:3nd ry|3ndry|robottina))?$/],
 ['farewell',/^(?:arrivederci|a presto|buonanotte|ciao ciao|bye)$/],
 ['compare',/^(?:sei (?:piu|meno) (?:simpatica|intelligente|brava|carina) di endy|preferisco te a endy)$/],
 ['compliment',/^(?:sei (?:molto |davvero )?(?:carina|bella|simpatica|adorabile|brava|fantastica)(?: lo sai)?|che carina|brava|bel lavoro)$/],
 ['insult',/^(?:sei (?:stupida|inutile|scema|antipatica)|non servi a niente|sei un rottame)$/],
 ['romance',/^(?:sei innamorata di me|mi ami|ti piaccio|ti amo|ti voglio bene|vuoi uscire con me)$/],
 ['intelligence',/^(?:sei intelligente|sei una ia|sei un intelligenza artificiale|hai un cervello)$/],
 ['boredom',/^(?:ti sto annoiando|sei annoiata|ti annoi)$/],
 ['humor',/^(?:ti credi simpatica|ti credi divertente|sei sarcastica)$/],
 ['endy',/^(?:dov e endy|dove e endy|dove si trova endy|dov e finita endy)$/],
 ['personal',/^(?:come stai|chi sei|quanti anni hai|dove vivi|cosa ti piace|come ti chiami|come va|sei arrabbiata|ti ricordi di me|how are you)$/]
];
const socialSarcasm=new Set(['compliment','compare','insult','romance','intelligence','boredom','humor','endy']);
export class BehavioralCore{
 constructor({sarcasm=true,repeatWindow=30000}={}){this.sarcasm=sarcasm;this.repeatWindow=repeatWindow;this.reset()}
 reset(){this.lastTechnical=null;this.lastAt=0;this.count=Object.create(null)}
 pick(key){const lines=replies[key];const i=this.count[key]||0;this.count[key]=i+1;return lines[i%lines.length]}
 respond(input,result,{now=Date.now()}={}){
  const q=normalize(input);
  let group,state;
  // A verified technical match always takes precedence over banter.
  if(result.status==='match'){
   const repeat=this.lastTechnical===q&&now>=this.lastAt&&now-this.lastAt<=this.repeatWindow;
   this.lastTechnical=q;this.lastAt=now;group=repeat?'repeat':'match';state=repeat?'impatient':'satisfied';
  }else if(result.status==='ambiguous'){group='ambiguous';state='thinking';this.lastTechnical=null}
  else{
   this.lastTechnical=null;
   const social=patterns.find(([,p])=>p.test(q))?.[0];
   group=social||(result.status==='greeting'?'greeting':result.status==='personal'?'personal':result.status==='empty'?'empty':'unknown');
   state=group==='unknown'?'confused':group==='farewell'?'standby':group==='thanks'?'satisfied':'neutral';
   if(socialSarcasm.has(group)){if(this.sarcasm)state='sarcastic';else group='neutralSocial'}
  }
  return {state,group,line:this.pick(group),matches:result.matches,status:result.status};
 }
 event(name){
  if(name==='selected')return {state:'satisfied',line:'Scheda selezionata.'};
  if(name==='thinking')return {state:'thinking',line:'Consultazione in corso.'};
  if(name==='alarm')return {state:'alarm',line:'Errore tecnico. Verificare lo stato del sistema.'};
  if(name==='standby')return {state:'standby',line:'In attesa di richieste.'};
  return {state:'neutral',line:'Unità operativa.'};
 }
}
