function eggProfit({eggs, feedCost, otherCost, pricePerDozen}) {
  const vals=[eggs,feedCost,otherCost,pricePerDozen];
  if(vals.some(v=>!Number.isFinite(v)||v<0)||eggs===0) throw new Error('Enter numbers 0 or more, eggs above 0');
  const dozen=eggs/12, revenue=dozen*pricePerDozen, cost=feedCost+otherCost;
  return {dozen, revenue, cost, profit:revenue-cost, breakEvenPerDozen:cost/dozen, costPerEgg:cost/eggs};
}
if(typeof module!=='undefined') module.exports={eggProfit};
