import React from "react";
import "./ProfileCard.css";

const ProfileCard = () => {
  return (
    <div className="profile-card">
      <img
        src="profilee.jpeg"
        alt="Profile"
        width="70"
        height="70"
        className="profile-img"
      />
      <h2>Jessica Randall</h2>
      <h5>London, United Kingdom</h5>
      <p>"Full Stack Developer and avid reader."</p>
      <button>GitHub</button>
      <br />
      <button>Frontend Mentor</button>
      <br />
      <button>LinkedIn</button>
      <br />
      <button>Twitter</button>
      <br />
      <button>Instagram</button>
    </div>
  );
};

export default ProfileCard;

