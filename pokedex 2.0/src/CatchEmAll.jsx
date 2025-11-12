import Pokemon from "./Pokemon"

function CatchEmAll({ pokemon, setPokedex }) {

    return (
        <ul>
            {pokemon.map(p =>
                <Pokemon
                    key={p.id}
                    setPokedex={setPokedex}
                    {...p}
                />
            )}
        </ul>
    )
}

export default CatchEmAll