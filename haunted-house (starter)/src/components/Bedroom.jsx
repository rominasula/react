import Ghost from "./Ghost";
import Closet from "./Closet";
import Light from "./Light";

function Bedroom({ light, setLight, yoink }) {
  return (
    <div className={light.on ? "room on" : "room"}>
      <Light light={light} setLight={setLight} />
      Bedroom
      <Ghost light={light} />
      <Closet light={light} setLight={setLight} yoink={yoink} />
    </div>
  );
}

export default Bedroom;
