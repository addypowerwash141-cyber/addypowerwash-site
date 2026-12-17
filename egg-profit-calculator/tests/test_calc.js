const {eggProfit}=require('../calc.js'); const assert=require('assert');
const r=eggProfit({eggs:72,feedCost:12,otherCost:2.24,pricePerDozen:6});
assert.strictEqual(r.dozen,6); assert.ok(Math.abs(r.revenue-36)<1e-9);
assert.ok(Math.abs(r.profit-21.76)<1e-9); assert.ok(Math.abs(r.breakEvenPerDozen-2.3733333)<1e-6);
assert.throws(()=>eggProfit({eggs:0,feedCost:1,otherCost:0,pricePerDozen:6}));
assert.throws(()=>eggProfit({eggs:12,feedCost:-1,otherCost:0,pricePerDozen:6}));
console.log('PASS 5 checks: audit sample 72 eggs -> 36 revenue, 21.76 profit, 2.37 break-even/dozen');
