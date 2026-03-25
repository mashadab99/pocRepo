import { ToastContainer } from "react-toastify";
import { useState } from "react";

import UserGallery from "./UserGallery";
import DefaultJourney from "./defaultJourney";
import UserProfile from './UserProfile';

import "react-toastify/dist/ReactToastify.css";

const MidJourney = ({ uploadState, userData }) => {
  const [profile, setProfile] = useState(false);

  return (
    <>
      <UserProfile setProfile={setProfile} />
      {userData && profile ? (
        <UserGallery uploadState={uploadState} userData={userData} />
      ) : (
        <DefaultJourney uploadState={uploadState} />
      )}
      <ToastContainer
        position="bottom-right"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        theme="dark"
      />
    </>
  );
};

export default MidJourney;
