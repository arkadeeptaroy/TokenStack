const test = require('node:test');
const assert = require('node:assert/strict');
const data = require('../data.js');
const U = require('../model-utils.js');
const models = data.models;
test('unique IDs, source URLs and dated snapshot',()=>{
  assert.equal(new Set(models.map(m=>m.id)).size,models.length);
  assert.match(data.updated,/^\d{4}-\d{2}-\d{2}$/);
  models.forEach(m=>{assert.match(m.source,/^https:\/\//); assert.ok(Number.isFinite(m.score)); assert.ok(m.context>0);});
});
test('local models never carry hosted price or speed values',()=>{
  const local=models.filter(m=>!U.isCloud(m));
  assert.equal(local.length,2);
  local.forEach(m=>{['input','output','task','time','speed','latency'].forEach(k=>assert.equal(m[k],null));assert.ok(m.tag&&m.downloadGB>0&&m.localSource);assert.equal(U.estimatedCost(m,100,100,100),null);});
});
test('search, deployment, provider and weight filters compose',()=>{
  assert.equal(U.filterModels(models,{mode:'Ollama local',provider:'Alibaba',weights:'Open weights'}).length,2);
  assert.equal(U.filterModels(models,{query:'QWEN3.8'}).length,1);
  assert.equal(U.filterModels(models,{provider:'not a provider'}).length,0);
});
test('sorting places unavailable metrics last in either direction',()=>{
  for(const direction of ['asc','desc']){
    const sorted=U.sortModels(models,'input',direction);
    assert.equal(sorted.slice(-2).filter(m=>!U.isCloud(m)).length,2);
  }
  assert.equal(U.sortModels(models,'score','desc')[0].name,'Claude Fable 5.2');
});
test('monthly cost formula and zero usage',()=>{
  const m=models.find(x=>x.id==='gpt-6-2-sol');
  assert.equal(U.estimatedCost(m,10000,2000,500),90);
  assert.equal(U.estimatedCost(m,0,2000,500),0);
});
test('CSV contains headers, one record per model, and escapes quotes',()=>{
  const out=U.csv(models);
  assert.equal(out.split('\r\n').length,models.length+1);
  assert.ok(out.includes('"Input USD/1M"'));
  assert.ok(U.csv([{...models[0],name:'A "quoted" name'}]).includes('A ""quoted"" name'));
});
