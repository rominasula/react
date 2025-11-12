import { useState } from "react"

import Ghost from "./Ghost"
import Light from "./Light"

function Bathroom({ light, setLight }) {


    return (
        <div className={light.on ? "room on" : "room"}>
           
           <Light light={light} setLight={setLight} />
            Bathroom
            <Ghost light={light}/> 
        </div>
    )
}

export default Bathroom