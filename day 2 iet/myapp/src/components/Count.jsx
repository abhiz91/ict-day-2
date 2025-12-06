import { Button } from '@mui/material'
import React, { useState } from 'react'

const Count = () => {

    var [num, setValue] = useState(0)
    
    const add = () => {
        setValue(num+1)
    }
    const sub = () => {
        setValue(num-1)
    }
  return (
      <div>
          <h2>COUNT:{num}</h2>
          <Button variant='contained' onClick={add}>+</Button>
          &nbsp; &nbsp;
          <Button variant='contained' onClick={sub}>-</Button>
      


    </div>
  )
}

export default Count