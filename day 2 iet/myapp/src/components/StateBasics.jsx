import { Button, TextField } from '@mui/material';
import React, { useState } from 'react'

const StateBasics = () => {
    
    var [name, setName] = useState()
    var [value, setValue] = useState()

    const handleInput = (e) => {
        console.log(e.target.value);
        setName(e.target.value)
    }
    const submitHandler = () => {
        setValue(name)
    }
  return (
      <div>
          <h2>Welcome {value}</h2>
          <TextField label="name" variant="outlined" onChange={handleInput} />
          <Button variant="contained" onClick={submitHandler}>modify</Button> <br />
          
    </div>
  )
}

export default StateBasics