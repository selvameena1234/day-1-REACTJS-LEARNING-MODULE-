import React from "react";
import "./personalBio.css";

function personalBio(props) {
  return (
    <div className="bio-card">
      <h2>Name: {props.name}</h2>
      <h3>Age: {props.age}</h3>
      <p>Bio: {props.bio}</p>
    </div>
  );
}

export default personalBio;