import { BudgetProvider, useBudget } from "./context/BudgetContext";
import Balance from "./components/Balance";
import Summary from "./components/Summary";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import { calculateTotals } from "./utils/calculations";

import {
 Container,
 Typography,
 Paper,
 Box
} from "@mui/material";

function BudgetApp(){

 const { transactions } = useBudget();

 const { income, expense, balance } =
  calculateTotals(transactions);

 return (

  <Container maxWidth="sm">

   <Paper elevation={3} sx={{p:4, mt:5}}>

    <Typography
     variant="h4"
     align="center"
     gutterBottom
    >
     Budget Tracker
    </Typography>

    <Balance balance={balance} />

    <Summary
     income={income}
     expense={expense}
    />

    <Box mt={3}>
     <TransactionForm />
    </Box>

    <Box mt={3}>
     <TransactionList />
    </Box>

   </Paper>

  </Container>

 );

}

export default function App(){

 return(
  <BudgetProvider>
   <BudgetApp/>
  </BudgetProvider>
 )

}