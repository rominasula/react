import { useState } from "react";
import { color } from "./util";

function Pokemon({ src, name, type, setPokedex }) {

    const [caught, setCaught] = useState(false)

    return (
        <li className={caught ? "caught" : ""}>
            <p><img src={src} alt={name} /></p>
            <p>
                <span> {name} </span> 
                <span> | </span>
                <span style={{ color: color(type) }}> {type} </span>
                <br /> <br />
                <button onClick={() => {
                    setCaught(!caught)
                    setPokedex(p => [...p, { name, src }])
                }} disabled={caught}>Catch</button>
            </p>
        </li>
    )
}

export default Pokemon;