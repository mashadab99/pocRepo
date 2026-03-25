import React from "react";
import {
  AuthenticatedTemplate,
  UnauthenticatedTemplate,
} from "@azure/msal-react";
import Typography from "@mui/material/Typography";

export default function Home() {
  return (
    <>
      <AuthenticatedTemplate>
        {/* <Button variant="contained" color="primary" href="/profile">
          Request Profile Information
        </Button> */}
         <Typography variant="h6" style={{marginTop:'200px'}}>
          <center><h1>Welcome To Image Generator</h1></center>
         
        </Typography>
      </AuthenticatedTemplate>

      <UnauthenticatedTemplate>
        <Typography variant="h6" style={{marginTop:'200px'}}>
          <center><h1>Welcome To Image Generator</h1></center>
          <center><h1>Please Sign-In</h1></center>
        </Typography>
      </UnauthenticatedTemplate>
    </>
  );
}
