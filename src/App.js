import React, { useState } from "react";
import Greeting from "./greeting";
import "./App.css";
import Counter from "./Counter";

function App() {
  // const [name, setName] = useState("");

  // const handleChange = (e) => {
  //   setName(e.target.value);
  // };
  // return (
  //   <div classname="container">
  //     <h1>Hello, {name ? name : "Guest"}! 👋</h1>
  //     <input
  //       type="text"
  //       placeholder="Enter your name"
  //       value={name}
  //       onChange={handleChange}
  //     />
  //     <p className="sub">Start typing your name above to get greeted!</p>
  //   </div>
  // );

  return(
    <div>
      <Counter/>
    </div>
  );
}

export default App;
