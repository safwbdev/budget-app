import { Paper, Typography, List, ListItem } from "@mui/material";
import { useBudget } from "../context/BudgetContext";
import useInsights from "../hooks/useInsights";

export default function Insights(){

 const { transactions } = useBudget();
 const insights = useInsights(transactions);

 if(!insights.length) return null;

 return(

  <Paper sx={{p:3, mt:3}}>

   <Typography variant="h6">
    Financial Insights
   </Typography>

   <List>

    {insights.map((i,index)=>(
     <ListItem key={index}>
      {i}
     </ListItem>
    ))}

   </List>

  </Paper>

 );

}