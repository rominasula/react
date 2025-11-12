// useState is a React Hook that lets us create state inside a component
import { useState } from "react";
import bulbOn from "./assets/bulb-on.png";
import bulbOff from "./assets/bulb-off.png";
import "./App.css";

function App() {
  // State to check if light is on or off
  const [light, setLight] = useState(true);

  // Toggle the state when switch is clicked
  function handleSwitchClick() {
    setLight(!light);
  }

  // Style object that changes background and text color dynamically
  const styleObject = {
    backgroundColor: light ? "white" : "black",
    color: light ? "black" : "white",
    height: "100vh",        // makes background fill the screen
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center"
  };

  return (
    <div style={styleObject}>
      <h1>{light ? "This room is LIT 💡" : "The room is DARK"}</h1>

      {/* Change bulb image based on state */}
      <img src={light ? bulbOn : bulbOff} alt="light bulb" width="150" />

      {/* Switch button */}
      <div
        className={light ? "switch" : "switch dark"}
        onClick={handleSwitchClick}
      >
        <div
          className={light ? "switch-button" : "switch-button dark"}
        ></div>
      </div>
    </div>
  );
}

export default App;
