import React from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';


const Add = () => {
  return (
    <div style={{textAlign:'center'}}>
      <h2 style={{fontFamily:'serif', fontStyle:'oblique'}}>ADD PRODUCTS</h2>
      <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '50ch' } }}
      noValidate
      autoComplete="off"
    >
      <TextField id="outlined-basic" label="Title" variant="outlined" />
      <br />
      <TextField id="outlined-basic" label="Description" variant="outlined" />
      <br />
      <TextField id="outlined-basic" label="Status" variant="outlined" />
      <br />
      <TextField id="outlined-basic" label="Image" variant="outlined" />
      <br />
       <Button variant="contained" style={{backgroundColor:'#541f77ff'}}>ADD PRODUCT</Button>
      
    </Box>

    </div>
  )
}

export default Add