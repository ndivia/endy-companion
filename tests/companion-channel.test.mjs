import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {lookup,validateKB} from '../js/android-engine.mjs';
import * as p from '../js/companion-channel.mjs';
const kb=validateKB(JSON.parse(readFileSync(new URL('../android/knowledge.json',import.meta.url))));
assert.equal(kb.tools.length,5);assert.equal(kb.cards.find(c=>c.id==='outfit-route').tool,'character');
for(const [q,status,id] of [["Come caricare Endy?","match","character-endy"],["Vision Bridge","match","vision-bridge"],["Pose Character","match","pose-overlap"],["Outfit","match","outfit-route"],["Come stai?","personal"],["ciao","greeting"],["come funziona il teletrasporto","unknown"],["","empty"],["stile e paesaggio","ambiguous"],["Come descrivere immagine?","match","vision-route"],["seed","match","idea-seed"],["salvare OC","match","character-save"],["illuminazione","match","lighting-overlap"],["3ND-RY","match","android"],["card","match","card-system"],["subject binding","match","subject-binding"],["posa","match","pose-overlap"]]){const r=lookup(kb,q);assert.equal(r.status,status,q);if(id)assert.equal(r.matches[0].id,id,q)}
const ctx={"studio":"image","version":"simulated","mode":"card","status":"ready","subjectCount":0,"characterCount":2,"warnings":["zero-subjects"]},peer={},origin='https://ndivia.github.io',session='test',opts={peer,origin,session,types:['context','hello','ack']};
const e={source:peer,origin,data:p.envelope(session,'context',1,ctx)};
assert.ok(p.validateContext(ctx));
for(const bad of [{...ctx,prompt:'private'},{...ctx,subjectCount:-1},{...ctx,studio:'vision'},{...ctx,mode:'free'},{...ctx,subjectCount:1}])assert.equal(p.validateContext(bad),null);
assert.ok(p.acceptEnvelope(e,opts));
for(const bad of [{...e,origin:'https://bad.example'},{...e,source:{}},{...e,data:{...e.data,session:'wrong'}},{...e,data:{...e.data,type:'apply'}},{...e,data:{...e.data,seq:-1}},{...e,data:{...e.data,extra:1}}])assert.equal(p.acceptEnvelope(bad,opts),null);
assert.ok(p.acceptEnvelope({...e,data:p.envelope(session,'ack',1)},opts));
assert.match(p.contextAnswer('Perché non vedo i personaggi?',ctx),/zero soggetti/);assert.match(p.contextAnswer('Dove sono?',null),/Nessuno/);assert.match(p.contextAnswer('Dove sono?',ctx),/Image Studio/);assert.match(p.contextAnswer('Perché non vedo i personaggi?',{...ctx,subjectCount:null,warnings:[]}),/non equivale a zero/);
console.log('PASS knowledge and channel checks');
