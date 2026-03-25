import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import WelcomeName from "./WelcomeName";
import SignInSignOutButton from "./SignInSignOutButton";
import Link from "next/link";

const NavBar = () => {
  return (
    <div sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <Typography sx={{ flexGrow: 1 }}>
            <Link href="/" style={{color:'#fff',fontSize:"20px"}}>
              Home
            </Link>
          </Typography>
          <Typography sx={{ flexGrow: 20 }}>
            <Link href="/imageGenerator" style={{color:'#fff',fontSize:"20px"}}>
              Image Generator
            </Link>
          </Typography>
          <WelcomeName />
          <SignInSignOutButton />
        </Toolbar>
      </AppBar>
    </div>
  );
};

export default NavBar;
