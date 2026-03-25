import { useState } from "react";

const UserProfile = ({ setProfile }) => {
  const [active, setActive] = useState("active");
  const [gallery, setGallery] = useState("");

  const ToggleHandler = () => {
    setProfile(false);
    setActive("active");
    setGallery("");
  };

  const galleryHandler = () => {
    setProfile(true);
    setActive("");
    setGallery("active");
  };
  return (
    <div className="nav nav-tabs">
      <li className="nav-item">
        <button
          className={active + " " + "btn"}
          onClick={() => ToggleHandler()}
        >
          collection
        </button>
      </li>
      <li className="nav-item">
        <button
          className={gallery + " " + "btn"}
          onClick={() => galleryHandler()}
        >
          my collection
        </button>
      </li>
    </div>
  );
};

export default UserProfile;
