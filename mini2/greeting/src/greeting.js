import React from "react";

function Greeting(props) {
  const style = {
    backgroundColor: "lightblue",
    padding: "20px",
    textAlign: "center",
    borderRadius: "10px",
    width: "300px",
    margin: "50px auto",
    fontSize: "20px",
    fontWeight: "bold"
  };

  return (
    <div style={style}>
      Hello, {props.name}!
    </div>
  );
}

export default Greeting;