import { Link } from "react-router"


function Pokedex({ className, pokedex }) {
    return (
        <div
            id='pokedex'
            className={className}
        >
            {pokedex.map(p => 
                <Link key={p.name} to={`/pokedex/${p.name}`}>
                    <img
                        src={p.src}
                        alt={p.name}
                    />
                </Link>
            )}
        </div>
    )
}

export default Pokedex