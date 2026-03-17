import { useState } from "react";
import { useBudget } from "../context/BudgetContext";
import { v4 as uuid } from "uuid";

import {
 TextField,
 Button,
 Stack
} from "@mui/material";

export default function TransactionForm(){

 const { addTransaction } = useBudget();

 const [text,setText] = useState("");
 const [amount,setAmount] = useState("");

 function handleSubmit(e){

  e.preventDefault();

  if(!text || !amount) return;

  addTransaction({
   id: uuid(),
   text,
   amount: Number(amount)
  });

  setText("");
  setAmount("");

 }

 return(

  <form onSubmit={handleSubmit}>

   <Stack spacing={2}>

    <TextField
     label="Description"
     value={text}
     onChange={(e)=>setText(e.target.value)}
     fullWidth
    />

    <TextField
     label="Amount (negative = expense)"
     value={amount}
     onChange={(e)=>setAmount(e.target.value)}
     fullWidth
    />

    <Button
     variant="contained"
     type="submit"
    >
     Add Transaction
    </Button>

   </Stack>

  </form>

 )

}