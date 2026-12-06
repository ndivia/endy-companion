import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {lookup,validateKB} from '../js/android-engine.mjs';
import {BehavioralCore,STATES} from '../js/android-behavior.mjs';
const kb=validateKB(JSON.parse(readFileSync(new URL('../android/knowledge.json',import.meta.url))));
const tests=[["Ciao, robottina!","greeting","neutral"],["Sei carina, lo sai?","compliment","sarcastic"],["Sei più simpatica di Endy","compare","sarcastic"],["Grazie!","thanks","satisfied"],["Sei intelligente?","intelligence","sarcastic"],["Non servi a niente","insult","sarcastic"],["Come stai?","personal","neutral"],["Ti sto annoiando?","boredom","sarcastic"],["Dov'è Endy?","endy","sarcastic"],["A presto","farewell","standby"],["Come funziona il teletrasporto?","unknown","confused"],["Stile e paesaggio","ambiguous","thinking"],["Come caricare Endy?","match","satisfied"]];
const core=new BehavioralCore();
for(const [q,group,state] of tests){const r=lookup(kb,q),b=core.respond(q,r,{now:1000});assert.equal(b.group,group,q);assert.equal(b.state,state,q);assert.equal(b.matches,r.matches)}
const q='Come caricare Endy?',r=lookup(kb,q);
assert.equal(core.respond(q,r,{now:2000}).state,'impatient');
assert.equal(core.respond(q,r,{now:40000}).state,'satisfied');
core.sarcasm=false;assert.equal(core.respond('Sei carina',lookup(kb,'Sei carina')).state,'neutral');
core.reset();const a=core.respond('Grazie',lookup(kb,'Grazie')),b=core.respond('Grazie',lookup(kb,'Grazie'));assert.notEqual(a.line,b.line);
assert.equal(Object.keys(STATES).length,8);assert.equal(core.event('alarm').state,'alarm');
console.log('PASS behavioral routines and unchanged technical results');
