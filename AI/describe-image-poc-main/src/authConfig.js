// Config object to be passed to Msal on creation
export const msalConfig = {
  auth: {
    clientId: "d695e086-dc8e-4a65-a74b-e613e4e4d8de",
    authority:
      "https://login.microsoftonline.com/d9454a44-01f6-4fa9-9ad1-15ee73b1b80d",
    redirectUri: "/imageGenerator",
    postLogoutRedirectUri: "/",
  },
  system: {
    allowNativeBroker: false, // Disables WAM Broker
  },
};

// Add here scopes for id token to be used at MS Identity Platform endpoints.
export const loginRequest = {
  scopes: ["User.Read"],
};

// Add here the endpoints for MS Graph API services you would like to use.
export const graphConfig = {
  graphMeEndpoint: "https://graph.microsoft.com/v1.0/me",
};
