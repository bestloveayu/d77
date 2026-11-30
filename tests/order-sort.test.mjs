import test from 'node:test';
import assert from 'node:assert/strict';
import {sortOrders} from '../public/order-sort.js';
test('newest and oldest reverse valid timestamps and keep missing times last',()=>{
 const rows=[{id:'early',name:'甲',time:'2026/10/1 上午 12:30:00'},{id:'none',name:'乙',time:''},
 {id:'late',name:'丙',time:'2026/10/2 下午 10:47:52'},{id:'bad',name:'丁',time:'無效'}];
 assert.deepEqual(sortOrders(rows,'new').map(o=>o.id),['late','early','none','bad']);
 assert.deepEqual(sortOrders(rows,'old').map(o=>o.id),['early','late','none','bad']);
 assert.equal(rows[0].id,'early');
});
