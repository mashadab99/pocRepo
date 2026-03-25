import { MsalAuthenticationTemplate, useMsal } from "@azure/msal-react";
import { InteractionType } from "@azure/msal-browser";
import { loginRequest } from "../src/authConfig";
import React from "react";
import Typography from "@mui/material/Typography";
import ImageGenerator from "../src/components/imageGenerator/discord";
const ErrorComponent = ({ error }) => {
  return (
    <Typography variant="h6">An Error Occurred: {error.errorCode}</Typography>
  );
};
const Loading = () => {
  return (
    <>
      <div className="text-center">
        <div className="spinner-border" role="status">
          <span className="visually-hidden"></span>
        </div>
      </div>

      <Typography variant="h6">Verifying...</Typography>
    </>
  );
};
export default function Midjourney() {
  const authRequest = {
    ...loginRequest,
  };

  return (
    <MsalAuthenticationTemplate
      interactionType={InteractionType.Redirect}
      authenticationRequest={authRequest}
      errorComponent={ErrorComponent}
      loadingComponent={Loading}
    >
      <ImageGenerator />
    </MsalAuthenticationTemplate>
  );
}
