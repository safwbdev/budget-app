import { useBudget } from "../context/BudgetContext";

import {
 List,
 ListItem,
 ListItemText,
 IconButton,
 Typography
} from "@mui/material";

// import DeleteIcon from "@mui/icons-material/Delete";

export default function TransactionList(){

 const { transactions, deleteTransaction } = useBudget();

 return(

  <div>

   <Typography variant="h6" gutterBottom>
    Transactions
   </Typography>

   <List>

    {transactions.map(tx => (

     <ListItem
      key={tx.id}
      secondaryAction={
       <IconButton
        edge="end"
        onClick={()=>deleteTransaction(tx.id)}
       >
        {/* <DeleteIcon/> */}
       DELETE
       </IconButton>
      }
     >

      <ListItemText
       primary={tx.text}
       secondary={
        tx.amount > 0
         ? `+${tx.amount}`
         : tx.amount
       }
      />

     </ListItem>

    ))}

   </List>

  </div>

 );

}