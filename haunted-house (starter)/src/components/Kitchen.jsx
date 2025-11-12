import { useState } from "react"
import Ghost from "./Ghost"
import Light from "./Light"

function Kitchen({ light, setLight }) {

    return (
        <div className={light.on ? "room on" : "room"}>

            <Light light={light} setLight={setLight} />
            Kitchen
            <Ghost light={light} />
        </div>
    )
}

export default Kitchen