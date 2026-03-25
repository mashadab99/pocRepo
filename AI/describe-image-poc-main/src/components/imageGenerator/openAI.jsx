import { ToastContainer } from "react-toastify";
import { useEffect, useState } from "react";

import UserGallery from "./UserGallery";
import DefaultOpenai from "./defaultOpenai";
import UserProfile from "./UserProfile";

import "react-toastify/dist/ReactToastify.css";

const ImageGenerator = ({ uploadState, userData }) => {
  const [profile, setProfile] = useState(false);
  useEffect(() => {}, [profile]);
  return (
    <>
      <UserProfile setProfile={setProfile} />
      {userData && profile ? (
        <UserGallery uploadState={uploadState} userData={userData} />
      ) : (
        <DefaultOpenai uploadState={uploadState} />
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

export default ImageGenerator;
