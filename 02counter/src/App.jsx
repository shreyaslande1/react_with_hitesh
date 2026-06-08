import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  let [counter, setcounter] = useState(15);

  const addvalue = () => {
    if (counter < 20) {
      console.log("clicked");

      setcounter((prevcounter) => prevcounter + 1);
    }
  };
  const removevalue = () => {
    if (counter > 0) {
      setcounter((prev) => prev - 1);
    }
  };

  return (
    <>
      <h1>shreyas the developer</h1>
      <h2>counter value:{counter}</h2>

      <button onClick={addvalue}>add value</button>
      <br></br>
      <button onClick={removevalue}>remove value</button>
    </>
  );
}

export default App;
