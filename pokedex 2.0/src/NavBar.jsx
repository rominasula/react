import { useNavigate } from "react-router"

function NavBar({ show, setShow }) {

    let navigate = useNavigate()

    return (
      <>
        <h1 onClick={() => navigate("/")}>Catch 'em all!</h1>
        <h2 
            onClick={() => {
                setShow(!show)
            }}
        >
            Pokedex
        </h2>
      </>
    )
}

export default NavBar