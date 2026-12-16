const test=require('node:test'),assert=require('node:assert/strict');const {validate}=require('../server');
test('valid record is accepted',()=>assert.equal(validate({"name":"sample","category":"sample","price":1}),null));
test('missing required fields are rejected',()=>assert.match(validate({}),/Missing field/));
test('unknown fields are rejected',()=>assert.match(validate({unexpected:true}),/Unknown field/));
test('empty strings are rejected',()=>assert.match(validate({"name":''},true),/cannot be empty/));

test('REST API supports update, search, invalid JSON and missing records',async()=>{
 const created=await fetch(base+'/api/'+resource,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(sample)});
 assert.equal(created.status,201);const item=(await created.json()).data;
 const field=Object.keys(sample)[0],updatedValue='updated-'+Date.now();
 const changed=await fetch(base+'/api/'+resource+'/'+item.id,{method:'PATCH',headers:{'content-type':'application/json'},body:JSON.stringify({[field]:updatedValue})});
 assert.equal(changed.status,200);assert.equal((await changed.json()).data[field],updatedValue);
 const searched=await fetch(base+'/api/'+resource+'?q='+encodeURIComponent(updatedValue));
 assert.equal(searched.status,200);assert.ok((await searched.json()).count>=1);
 const invalid=await fetch(base+'/api/'+resource,{method:'POST',headers:{'content-type':'application/json'},body:'{'});
 assert.equal(invalid.status,400);
 const missing=await fetch(base+'/api/'+resource+'/missing-record-id');
 assert.equal(missing.status,404);
 await fetch(base+'/api/'+resource+'/'+item.id,{method:'DELETE'});
});
