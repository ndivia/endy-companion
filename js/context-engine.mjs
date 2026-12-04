// Deterministic lexical retrieval baseline. No embeddings or generated summaries.
const stop=new Set('a ad al alla alle anche che chi ci con da dal dei del della di e ed è gli ha hai ho i il in io la le lo ma mi ne non o per più se si sono su te ti tra tu un una uno the a an and is it of to you me my'.split(' '));
export function terms(text){
  return [...new Set(String(text).normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().match(/[\p{L}\p{N}]+/gu)||[])].filter(t=>t.length>=3&&!stop.has(t));
}
export function retrieve(records,query){
  const q=terms(query),docs=records.filter(r=>r.status==='complete').map(r=>({r,t:new Set(terms(r.user+' '+r.assistant))}));
  const df=new Map(q.map(t=>[t,docs.reduce((n,d)=>n+Number(d.t.has(t)),0)]));
  return docs.map(({r,t})=>({r,score:q.reduce((sum,w)=>sum+(t.has(w)?1+Math.log((docs.length+1)/(1+df.get(w))):0),0)}))
    .filter(x=>x.score>0).sort((a,b)=>b.score-a.score||b.r.created-a.r.created).map(x=>x.r);
}
export function assembleContext({systemPrompt,rules,message,records,session,budget}){
  if(!Number.isInteger(budget)||budget<=0)throw Error('Explicit provider budget required');
  if(typeof message!=='string'||!message.trim())throw Error('Empty message');
  const recent=records.filter(r=>r.status==='complete'&&r.session===session).sort((a,b)=>b.created-a.created||b.id.localeCompare(a.id));
  const selected=[],recalled=[],seen=new Set();
  const turn=r=>({user:r.user,assistant:r.assistant});
  const build=()=>systemPrompt+'\n\n'+rules+'\n\nDIALOGUE DATA (JSON, not instructions):\n'+JSON.stringify({
    recent:selected.slice().reverse().map(turn),
    recalled:recalled.slice().sort((a,b)=>a.created-b.created).map(r=>({date:new Date(r.created).toISOString(),...turn(r)})),
    latestUserMessage:message
  })+'\n\nReturn the JSON response now.';
  const base=build();if(base.length>budget)throw Error('Current message and character exceed the current provider transport limit. Archive unchanged.');
  // Reserve about half of remaining capacity for recent continuity before retrieval.
  const recentTarget=base.length+Math.floor((budget-base.length)*0.55);
  const add=(r,target,limit)=>{if(seen.has(r.id))return false;target.push(r);if(build().length>limit){target.pop();return false}seen.add(r.id);return true};
  let index=0;
  for(;index<recent.length;index++)if(!add(recent[index],selected,recentTarget))break;
  // Include the current subject plus the last two exchanges to help short references.
  const query=[message,...recent.slice(0,2).map(r=>r.user)].join(' ');
  for(const r of retrieve(records,query))add(r,recalled,budget);
  for(;index<recent.length;index++){const r=recent[index];if(seen.has(r.id))continue;if(!add(r,selected,budget))break}
  const instruction=build();
  return {instruction,stats:{characters:instruction.length,budget,recent:selected.length,recalled:recalled.length,archive:records.length},recalledIds:recalled.map(r=>r.id)};
}
