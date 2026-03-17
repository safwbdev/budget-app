import { Typography, Box } from "@mui/material";

export default function Balance({ balance }) {

 return (

  <Box textAlign="center" mb={3}>

   <Typography
    variant="subtitle2"
    color="text.secondary"
   >
    Current Balance
   </Typography>

   <Typography variant="h4">
    ${balance}
   </Typography>

  </Box>

 );

}