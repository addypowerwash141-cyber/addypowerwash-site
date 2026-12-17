const assert=require('assert'); const {quote}=require('../calc.js');
// House 1500sqft normal once 10mi no tax: base180 subtotal180 low162 high207 mid184.50 dep92.25
let r=quote({service:'house',sqft:1500,rooms:0,difficulty:'normal',travelMiles:10,frequency:'once',tax:false});
assert.deepStrictEqual([r.base,r.travel,r.subtotal,r.low,r.high,r.midpoint,r.deposit],[180,0,180,162,207,184.5,92.25]);
// Rooms floor: 5 rooms=900eff, deep min220 vs198 =>220, hard1.25 weekly.8, travel30mi=>30, subtotal220*1+30=250
r=quote({service:'deep',sqft:0,rooms:5,difficulty:'hard',travelMiles:30,frequency:'weekly',tax:false});
assert.deepStrictEqual([r.effectiveSqft,r.base,r.travel,r.subtotal,r.low,r.high],[900,220,30,250,225,287.5]);
// Tax: pressure 1000sqft base180 easy.9 monthly.9 travel0 subtotal145.80 low131.22 high167.67 tax8.75 totals142.70/182.34 mid162.52 dep81.26
r=quote({service:'pressure',sqft:1000,difficulty:'easy',travelMiles:0,frequency:'monthly',tax:true});
assert.deepStrictEqual([r.subtotal,r.low,r.high,r.totalLow,r.totalHigh,r.midpoint,r.deposit,r.balance],[145.8,131.22,167.67,142.7,182.34,162.52,81.26,81.26]);
// Minimum: window 500sqft base max99,40=99
r=quote({service:'window',sqft:500}); assert.strictEqual(r.base,99);
// Validation
assert.throws(()=>quote({service:'house',sqft:0,rooms:0}),/sq ft or rooms/);
assert.throws(()=>quote({service:'nope',sqft:100}),/Pick a service/);
assert.throws(()=>quote({service:'house',sqft:-1}),/0 or more/);
console.log('PASS 7 quote calculator tests');
