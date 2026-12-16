const test=require('node:test'),assert=require('node:assert/strict');const {validate}=require('../server');
test('valid record is accepted',()=>assert.equal(validate({"name":"sample","category":"sample","price":1}),null));
test('missing required fields are rejected',()=>assert.match(validate({}),/Missing field/));
test('unknown fields are rejected',()=>assert.match(validate({unexpected:true}),/Unknown field/));
test('empty strings are rejected',()=>assert.match(validate({"name":''},true),/cannot be empty/));
