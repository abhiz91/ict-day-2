import { Button } from '@mui/material'
import React, { useState } from 'react'

const Name = () => {
    var [value, setValue] = useState()
    
    const react = () => {
        value='React'
        setValue(value)
    }
    const angular = () => {
        value='Angular'
        setValue(value)
    }
    const python = () => {
        value='Python'
        setValue(value)
    }
  return (
      <div>
          <h2>Welcome,{value}</h2>
          <Button variant='contained' onClick={react}>react</Button>
          <Button variant='contained' onClick={angular}>angular</Button>
          <Button variant='contained' onClick={python}>python</Button>
    </div>
  )
}

export default Name