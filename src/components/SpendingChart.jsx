import { PieChart, Pie, Cell, Tooltip } from "recharts";
import { Paper, Typography } from "@mui/material";

const COLORS = ["#1976d2", "#2e7d32", "#ed6c02", "#d32f2f", "#9c27b0"];

export default function SpendingChart({ data }) {

 return (

  <Paper sx={{p:3, mt:3}}>

   <Typography variant="h6" gutterBottom>
    Spending by Category
   </Typography>

   <PieChart width={350} height={250}>

    <Pie
     data={data}
     dataKey="value"
     nameKey="name"
     outerRadius={100}
    >

     {data.map((entry,index)=>(
      <Cell key={index} fill={COLORS[index % COLORS.length]} />
     ))}

    </Pie>

    <Tooltip />

   </PieChart>

  </Paper>

 );

}