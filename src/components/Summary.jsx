import { Grid, Paper, Typography } from "@mui/material";

export default function Summary({ income, expense }) {

 return (

  <Grid container spacing={2}>

   <Grid item xs={6}>

    <Paper sx={{p:2, textAlign:"center"}}>

     <Typography color="success.main">
      Income
     </Typography>

     <Typography>
      ${income}
     </Typography>

    </Paper>

   </Grid>

   <Grid item xs={6}>

    <Paper sx={{p:2, textAlign:"center"}}>

     <Typography color="error.main">
      Expense
     </Typography>

     <Typography>
      ${Math.abs(expense)}
     </Typography>

    </Paper>

   </Grid>

  </Grid>

 );

}