import { useMemo } from "react";

export default function useAnalytics(transactions){

 return useMemo(()=>{

  const categories = {};

  transactions.forEach(tx=>{

   if(tx.amount < 0){

    if(!categories[tx.category])
     categories[tx.category] = 0;

    categories[tx.category] += Math.abs(tx.amount);

   }

  });

  return Object.entries(categories).map(
   ([name,value]) => ({ name, value })
  );

 },[transactions]);

}