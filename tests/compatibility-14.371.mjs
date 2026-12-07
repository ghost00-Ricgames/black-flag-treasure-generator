import assert from 'node:assert/strict';
import {planPool,isPool} from '../scripts/parcels.mjs';

globalThis.foundry = {applications:{api:{DialogV2:{
  wait:async(config)=> config.window.title === 'Black Flag Treasure Generator'
    ? {mode:'encounter',range:'3-5',party:4,choices:'random',save:false,chat:false} : null,
  confirm:async()=>false
}}}};
globalThis.Hooks = {on(){},once(){}};
globalThis.game = {
  system:{id:'black-flag'},user:{id:'gm',isGM:true},users:{activeGM:{id:'gm'}},
  packs:new Map([['kp-tov-game-masters-guide.kp-tov-gmg-tables',{}]]),
  journal:{contents:[]}
};
const errors=[];
globalThis.ui = {notifications:{info(){},warn(message){errors.push(message);},error(message){errors.push(message);}}};
const moduleId='black-flag-treasure-generator';
let saved=0;
const pool = planPool({rewards:[{name:'Mock Reward',section:'Magic Items',rarity:'Common'}],
  coins:{cp:10,sp:20,gp:30,pp:40}}, {range:'3-5',party:4,choices:'random'});
const journal = {
  ownership:{default:0},
  flags:{[moduleId]:{treasureBudgetStore:true,pool}},
  getFlag(namespace,key){return this.flags?.[namespace]?.[key];},
  async setFlag(namespace,key,value){saved++; this.flags[namespace][key]=value;return this;}
};
game.journal.contents.push(journal);
const {openGenerator,getCurrentPool}=await import('../scripts/main.mjs');
assert.ok(isPool(pool));
assert.equal(getCurrentPool().cursor,0);

journal.flags[moduleId].pool={...pool,parcels:pool.parcels.slice(1)};
assert.throws(()=>getCurrentPool(),/invalid/i);
const oldError=console.error;
console.error=()=>{};
await openGenerator();
assert.equal(saved,0);
assert.match(errors.pop(),/invalid/i);

journal.flags[moduleId].pool=pool;
journal.ownership.default=2;
await openGenerator();
assert.equal(saved,0);
assert.equal(getCurrentPool().cursor,0);
assert.match(errors.pop(),/shared with players/i);

journal.ownership.default=0;
await openGenerator();
assert.equal(saved,1);
assert.equal(getCurrentPool().cursor,1);
console.error=oldError;
console.log('Passed Foundry 14.371 security and budget preservation checks.');
