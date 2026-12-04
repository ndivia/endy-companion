// Local archive. No network calls. The archive is independent of model context.
export function validateRecord(r){
  if(!r||typeof r.id!=='string'||!r.id||typeof r.session!=='string'||!r.session||
    !Number.isFinite(r.created)||typeof r.user!=='string'||!r.user.trim()||
    !['pending','complete','failed'].includes(r.status)||
    (r.status==='complete'&&(typeof r.assistant!=='string'||!r.assistant.trim()||typeof r.language!=='string')))
    throw Error('Invalid memory record');
  return {id:r.id,session:r.session,created:r.created,user:r.user,status:r.status,
    assistant:r.status==='complete'?r.assistant:'',language:r.status==='complete'?r.language:''};
}
export function parseBackup(text){
  const b=JSON.parse(text);
  if(b?.format!=='endy-memory-v1'||!Array.isArray(b.records))throw Error('Invalid backup format');
  const records=b.records.map(validateRecord);
  if(new Set(records.map(r=>r.id)).size!==records.length)throw Error('Duplicate memory IDs');
  return records;
}
export class MemoryStore{
  constructor(db){this.db=db}
  static open(factory=globalThis.indexedDB){
    return new Promise((resolve,reject)=>{
      if(!factory){reject(Error('IndexedDB unavailable'));return}
      const req=factory.open('endy-companion-memory',1);
      req.onupgradeneeded=()=>req.result.createObjectStore('turns',{keyPath:'id'});
      req.onerror=()=>reject(req.error);req.onblocked=()=>reject(Error('Database upgrade blocked; close other tabs'));
      req.onsuccess=()=>{req.result.onversionchange=()=>req.result.close();resolve(new MemoryStore(req.result))};
    });
  }
  transact(mode,operation){
    return new Promise((resolve,reject)=>{
      const tx=this.db.transaction('turns',mode);let result;
      tx.oncomplete=()=>resolve(result);
      tx.onabort=()=>reject(tx.error||Error('Memory transaction aborted'));
      tx.onerror=()=>reject(tx.error||Error('Memory transaction failed'));
      try{operation(tx.objectStore('turns'),value=>{result=value})}catch(e){try{tx.abort()}catch{}reject(e)}
    });
  }
  put(record){const r=validateRecord(record);return this.transact('readwrite',s=>s.put(r))}
  list(){return this.transact('readonly',(s,done)=>{const q=s.getAll();q.onsuccess=()=>done(q.result.sort((a,b)=>a.created-b.created||a.id.localeCompare(b.id)))})}
  clear(){return this.transact('readwrite',s=>s.clear())}
  async backup(){return JSON.stringify({format:'endy-memory-v1',records:await this.list()},null,2)}
  import(text){
    const records=parseBackup(text);
    // Atomic merge: existing IDs win; no replacement of existing history.
    return this.transact('readwrite',(s,done)=>{
      let added=0,skipped=0,remaining=records.length;
      if(!remaining){done({added,skipped});return}
      for(const r of records){const q=s.get(r.id);q.onsuccess=()=>{
        if(q.result)skipped++;else{s.add(r);added++}
        if(!--remaining)done({added,skipped});
      }}
    });
  }
  close(){this.db.close()}
}
