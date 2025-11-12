import { useEffect, useState } from "react"
import { useParams } from "react-router"

function PokemonDetails({ pokemon }) {

    const { name } = useParams()

    console.log(name)

    const [entry, setEntry] = useState({})

    useEffect(() => {

        const found = pokemon.find((p) => p.name === name)

        if (found) {
             setEntry(found)   
        }

    }, [name])

    return (
        <div>
            <h3>
                Pokemon: {entry.name}
            </h3>
            <img src={entry.src} alt={entry.name} />
            <p>Type: {entry.type}</p>
            <p>Description: {entry.description}</p>
        </div>
    )
}

export default PokemonDetails