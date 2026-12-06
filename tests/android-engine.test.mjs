import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {lookup,validateKB} from '../js/android-engine.mjs';
const k=validateKB(JSON.parse(readFileSync(new URL('../android/knowledge.json',import.meta.url))));
const cases=[["Come caricare Endy?","match","character-endy"],["Vision Bridge","match","vision-bridge"],["Pose Character","match","pose-overlap"],["Outfit","match","outfit-route"],["Come stai?","personal"],["ciao","greeting"],["come funziona il teletrasporto","unknown"],["","empty"],["stile e paesaggio","ambiguous"],["Come descrivere immagine?","match","vision-route"],["seed","match","idea-seed"],["salvare OC","match","character-save"],["illuminazione","match","lighting-overlap"],["3ND-RY","match","android"]];
for(const [q,status,id] of cases){const r=lookup(k,q);assert.equal(r.status,status,q);if(id)assert.equal(r.matches[0].id,id,q)}
console.log('PASS '+cases.length+' cases');
