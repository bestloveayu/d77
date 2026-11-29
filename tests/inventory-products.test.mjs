import test from 'node:test';
import assert from 'node:assert/strict';
import {inventoryProducts} from '../worker/inventory-products.mjs';
test('used catalog variant shares base inventory without adding stock twice',()=>{
 const base={name:'天氣吃墩',stock:3,usedStock:2,ordered:5,shipped:1,usedShipped:1,usedOrdered:null,customers:[]};
 const used={name:'天氣吃墩(二手)',stock:0,usedStock:0,ordered:2,price:525,customers:[{id:'u',name:'測試'}]};
 const result=inventoryProducts([base,used]);
 assert.equal(result.length,1);assert.equal(result[0].stock,3);assert.equal(result[0].usedStock,2);
 assert.equal(result[0].ordered,5);assert.equal(result[0].usedOrdered,2);assert.equal(result[0].usedOutstanding,1);
 assert.equal(result[0].usedShortage,0);assert.deepEqual(base.usedOrdered,null);
});
test('authoritative used demand is not added again; missing or ambiguous bases are retained',()=>{
 const base={name:'遊戲',usedOrdered:4,usedStock:1,usedShipped:1};
 const used={name:'遊戲（二手）',ordered:4};
 assert.equal(inventoryProducts([base,used])[0].usedOrdered,4);
 assert.equal(inventoryProducts([used]).length,1);
 assert.equal(inventoryProducts([base,{...base},used]).length,3);
 assert.equal(inventoryProducts([base,used,{...used}]).length,3);
});
