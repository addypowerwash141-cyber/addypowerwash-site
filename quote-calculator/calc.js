const SERVICES={
 house:{label:'House cleaning',rate:0.12,min:120},
 deep:{label:'Deep cleaning',rate:0.22,min:220},
 move:{label:'Move in/out cleaning',rate:0.25,min:250},
 window:{label:'Window cleaning',rate:0.08,min:99},
 pressure:{label:'Pressure washing',rate:0.18,min:180},
 janitorial:{label:'Storefront / janitorial',rate:0.10,min:99}
};
const DIFFICULTY={easy:0.90,normal:1.00,hard:1.25,extreme:1.50};
const FREQUENCY={once:1.00,weekly:0.80,biweekly:0.85,monthly:0.90};
const r2=n=>Math.round((n+Number.EPSILON)*100)/100;
function quote({service,sqft=0,rooms=0,difficulty='normal',travelMiles=0,frequency='once',tax=false}){
 const s=SERVICES[service]; if(!s) throw new Error('Pick a service');
 const vals=[sqft,rooms,travelMiles];
 if(vals.some(v=>!Number.isFinite(v)||v<0)) throw new Error('Enter numbers 0 or more');
 if(sqft===0&&rooms===0) throw new Error('Enter sq ft or rooms');
 if(!(difficulty in DIFFICULTY)) throw new Error('Pick difficulty');
 if(!(frequency in FREQUENCY)) throw new Error('Pick frequency');
 const effectiveSqft=Math.max(sqft,rooms*180);
 const base=Math.max(s.min,effectiveSqft*s.rate);
 const travel=Math.max(0,travelMiles-10)*1.50;
 const subtotal=base*DIFFICULTY[difficulty]*FREQUENCY[frequency]+travel;
 const low=subtotal*0.90, high=subtotal*1.15;
 const taxRate=tax?0.0875:0;
 const totalLow=low*(1+taxRate), totalHigh=high*(1+taxRate);
 const midpoint=(totalLow+totalHigh)/2;
 return {service:s.label,effectiveSqft,base:r2(base),travel:r2(travel),subtotal:r2(subtotal),
  low:r2(low),high:r2(high),taxRate,totalLow:r2(totalLow),totalHigh:r2(totalHigh),
  midpoint:r2(midpoint),deposit:r2(midpoint*0.50),balance:r2(midpoint*0.50)};
}
if(typeof module!=='undefined') module.exports={quote,SERVICES,DIFFICULTY,FREQUENCY};
