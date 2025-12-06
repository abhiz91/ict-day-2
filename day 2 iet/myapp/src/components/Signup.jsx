import { Button, TextField } from '@mui/material'
import React from 'react'

const Signup = () => {
  return (
      <div>
          <h1>SIGN UP PAGE</h1>
          <TextField label="Username" variant="outlined" /> <br /> <br />
          <TextField label="Password" variant="outlined" /> <br /> <br />
          <Button variant="contained">SIGN UP</Button> 
    </div>
  )
}

export default Signup