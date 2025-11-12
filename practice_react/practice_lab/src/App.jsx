import { useState } from 'react'
// import './App.css'

function App() {

  let [person, setPerson] = useState({ name: 'Bob', age: 50 })
  let [name, setName] = useState("")

  function handleClick() {
    setPerson({
      ...person,
      age: person.age + 1
    })
  }

  function handleChange(e) {
    setName(e.target.value)
  }

  function handleNameChange(newName) {
    let newPerson = { ...person }
    newPerson.name = newName
    setPerson(newPerson)
    setName("")
  }

  return (
    <>
      Name: {person.name}
      <br />
      <br />
      <input value={name} onChange={handleChange} />
      <br />
      <br />
      <button onClick={handleNameChange}>
        Change Name
      </button>
      <br />
      <br />
      Age: {person.age}
      <br />
      <br />
      <button onClick={handleClick}>
        Increment Age
      </button>
    </>
  )
}
export default App
