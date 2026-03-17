import { useMemo } from "react";

export default function useInsights(transactions){

 return useMemo(()=>{

  const insights = [];

  const totals = {};

  transactions.forEach(tx=>{

   if(tx.amount < 0){

    if(!totals[tx.category])
     totals[tx.category] = 0;

    totals[tx.category] += Math.abs(tx.amount);

   }

  });

  Object.entries(totals).forEach(([cat,value])=>{

   if(value > 300){
    insights.push(
     `High spending detected in ${cat}`
    );
   }

  });

  return insights;

 },[transactions]);

}