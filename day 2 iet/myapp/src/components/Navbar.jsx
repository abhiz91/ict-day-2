import { AppBar, Button, Toolbar } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <AppBar>
        <Toolbar>
          <h4>MY APP</h4> &nbsp; &nbsp;
          <Link to="/login">
            <Button variant="contained">LOG IN</Button>
          </Link>
          &nbsp; &nbsp;
          <Link to="/">
            <Button variant="contained">SIGN UP</Button>
          </Link>
          <Link to="/state">
            <Button variant="contained">CLICK</Button>
          </Link>
          &nbsp; &nbsp;
          <Link to="/count">
            <Button variant="contained">COUNT</Button>
          </Link>
          &nbsp; &nbsp;
          <Link to="/na">
            <Button variant="contained">Click here</Button>
          </Link>
          &nbsp; &nbsp;
          <Link to="/api">
            <Button variant="contained">Api</Button>
          </Link>
          &nbsp; &nbsp;
          <Link to="/car">
            <Button variant="contained">product</Button>
          </Link>
          &nbsp; &nbsp;
        </Toolbar>
      </AppBar>
      <br /> <br /> <br />
    </div>
  );
}

export default Navbar