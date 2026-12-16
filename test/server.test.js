const test=require('node:test');
const assert=require('node:assert/strict');
const {app,validate}=require('../server');
const resource='products',sample={name:'Regression Product',category:'Testing',price:12.5};
let server,base;
test.before(async()=>{server=app.listen(0);await new Promise(resolve=>server.once('listening',resolve));base='http://127.0.0.1:'+server.address().port});
test.after(async()=>{if(server)await new Promise((resolve,reject)=>server.close(e=>e?reject(e):resolve()))});
test('valid record is accepted',()=>assert.equal(validate(sample),null));
test('missing, unknown and invalid fields are rejected',()=>{
 assert.match(validate({}),/Missing field/);
 assert.match(validate({unexpected:true}),/Unknown field/);
 assert.match(validate({name:''},true),/cannot be empty/);
 assert.match(validate({price:-1},true),/non-negative/);
});
test('health endpoint responds',async()=>{
 const r=await fetch(base+'/api/health');assert.equal(r.status,200);assert.equal((await r.json()).ok,true);
});
test('CRUD, search, invalid JSON and missing record handling work',async()=>{
 const created=await fetch(base+'/api/'+resource,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(sample)});
 assert.equal(created.status,201);const item=(await created.json()).data;assert.ok(item.id);
 const read=await fetch(base+'/api/'+resource+'/'+item.id);assert.equal(read.status,200);
 const updated=await fetch(base+'/api/'+resource+'/'+item.id,{method:'PATCH',headers:{'content-type':'application/json'},body:JSON.stringify({name:'Updated Regression Product'})});
 assert.equal(updated.status,200);assert.equal((await updated.json()).data.name,'Updated Regression Product');
 const searched=await fetch(base+'/api/'+resource+'?q=Updated%20Regression');assert.equal(searched.status,200);assert.ok((await searched.json()).count>=1);
 const invalid=await fetch(base+'/api/'+resource,{method:'POST',headers:{'content-type':'application/json'},body:'{'});assert.equal(invalid.status,400);
 const missing=await fetch(base+'/api/'+resource+'/missing-id');assert.equal(missing.status,404);
 const removed=await fetch(base+'/api/'+resource+'/'+item.id,{method:'DELETE'});assert.equal(removed.status,200);
});
