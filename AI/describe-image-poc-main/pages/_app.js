import React from "react";
import Head from "next/head";
import "../src/styles/global.css";
import "bootstrap/dist/css/bootstrap.css";

import { useRouter } from "next/router";
import CssBaseline from "@mui/material/CssBaseline";
import { CacheProvider } from "@emotion/react";
import createEmotionCache from "../src/styles/createEmotionCache";

import { MsalProvider } from "@azure/msal-react";
import { PublicClientApplication, EventType } from "@azure/msal-browser";
import { msalConfig } from "../src/authConfig";
import { PageLayout } from "../src/components/Login/PageLayout";
import Grid from "@mui/material/Grid";
import { CustomNavigationClient } from "../src/utils/NavigationClient";

const clientSideEmotionCache = createEmotionCache();
export const msalInstance = new PublicClientApplication(msalConfig);

msalInstance.initialize().then(() => {
  const accounts = msalInstance.getAllAccounts();
  if (accounts.length > 0) {
    msalInstance.setActiveAccount(accounts[0]);
  }

  msalInstance.addEventCallback((event) => {
    if (event.eventType === EventType.LOGIN_SUCCESS && event.payload.account) {
      const account = event.payload.account;
      msalInstance.setActiveAccount(account);
      console.log(account)
    }
  });
});

export default function MyApp({
  Component,
  emotionCache = clientSideEmotionCache,
  pageProps,
}) {
  const router = useRouter();
  const navigationClient = new CustomNavigationClient(router);
  msalInstance.setNavigationClient(navigationClient);

  return (
    <CacheProvider value={emotionCache}>
      <Head>
        <title>Image Generator</title>
        <meta
          name="viewport"
          content="minimum-scale=1, initial-scale=1, width=device-width"
        />
      </Head>

      <CssBaseline />
      <MsalProvider instance={msalInstance}>
        <PageLayout>
          <Grid container justifyContent="center">
            <Component {...pageProps} />
          </Grid>
        </PageLayout>
      </MsalProvider>
    </CacheProvider>
  );
}
