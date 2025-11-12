import { useEffect, useState } from 'react'

import data from './data'

import Pokemon from './Pokemon'
import Pokedex from './Pokedex'
import CatchEmAll from './CatchEmAll'

import { Route, Routes, Navigate } from 'react-router'
import NavBar from './NavBar'
import PokemonDetails from './PokemonDetails'


function App() {

  const [pokemon] = useState(data)
  const [show, setShow] = useState(false)
  const [pokedex, setPokedex] = useState([])

  return (
    <div>
      <NavBar show={show} setShow={setShow} />

      <Routes>
        <Route path="/" element={<CatchEmAll pokemon={pokemon} setPokedex={setPokedex} />}/>
        <Route path="/pokedex/:name" element={<PokemonDetails pokemon={pokemon} />} />
        <Route path="*" element={<Navigate to="/" />}/>
      </Routes>
      
      <Pokedex 
        className={show ? 'visible' : ''} 
        pokedex={pokedex}
      />
    </div>
  )
}

export default App