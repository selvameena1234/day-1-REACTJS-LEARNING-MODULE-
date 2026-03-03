import React from "react";
import HobbiesList from "./HobbiesList";

function App() {
  const myHobbies = ["Reading", "Coding", "Traveling", "Photography", "Gaming"];

  return (
    <div className="App">
      <HobbiesList hobbies={myHobbies} />
    </div>
  );
}

export default App;