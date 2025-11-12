import { useState } from "react"
import Ghost from "./Ghost"
import Drawer from "./Drawer"
import Light from "./Light"

function Closet({ light, setLight, yoink }) {

    return (
        <div className={light.on ? "room on" : "room"}>
           <Light light ={light} setLight = {setLight} />
            Closet
            {light.on && <Drawer yoink ={yoink} />}
            <Ghost light={light} />
        </div>
    )
}

export default Closet