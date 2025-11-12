import { useState } from "react";
// import "./App.css";
// import  learner from "./data.js";
// import { Fragment } from "react";

// Part 1
// function Score({ date, score }) {
//   return (
//     <>
//       <p>{date}</p>
//       <p>{score}</p>
//     </>
//   );
// }

// function Learners({ name, bio, scores }) {
//   console.log(scores)
//   let results = scores.map((score) => <Fragment key={name + score.date}><Score {...score} /> </Fragment> );
//   return (
//     <>
//       <h1>{name}</h1>
//       <h2>{bio}</h2>
//       {results}
//     </>
//   );
// }

// function App() {
//   const [learnerData, setLearnerData] = useState(learner);

//   let results = learnerData.map((learner) => (
//     <Fragment key={learner.name}><Learners {...learner}/></Fragment>
//   ))

//   return (
//     <>
//       {results}
//     </>
//   );
// }


///Part 2
import './App.css'
function initialState() {
  return 0
}
function App() {
 let [ number, setNumber ] = useState(() => initialState());
 let [inputOne, setInputOne] = useState("");
 let [inputTwo, setInputTwo] = useState("");
 let [calc, setCalc] = useState([]);
 function handleAddClick() {
  //local variable, not a state
  // value is a string so we need Number
  let newCalc = Number(inputOne) + Number(inputTwo)
  setNumber(newCalc);
    calcHistory(`${inputOne} + ${inputTwo} =${newCalc}`)
 }
  function handleSubtractClick() {
     let newCalc = Number(inputOne) - Number(inputTwo)
  setNumber(newCalc);
    calcHistory(`${inputOne} - ${inputTwo} =${newCalc}`)
 }
  function handleMultiplyClick() {
     let newCalc = Number(inputOne) * Number(inputTwo)
  setNumber(newCalc);
    calcHistory(`${inputOne} * ${inputTwo} =${newCalc}`)
 }
  function handleDivideClick() {
     let newCalc = Number(inputOne) / Number(inputTwo)
  setNumber(newCalc);
    calcHistory(`${inputOne} / ${inputTwo} =${newCalc}`)
 }
   function handleClearClick() {
      setNumber(0)
      setInputOne("")
      setInputTwo("")
 }
 function handleChangeOne(e) {
    console.log(e.target.value)
    setInputOne(e.target.value)
    console.log('changing 1')
}
 function handleChangeTwo(e) {
    console.log(e.target.value)
    setInputTwo(e.target.value)
    console.log('changing 2')
}
function calcHistory(num) {
  let newCalc = [...calc ]
  newCalc.push(num)
  setCalc(newCalc);
}
  return (
    <>
     <h1>{number}</h1>
     <br/><br/>
    <input type="number" value={inputOne} onChange={handleChangeOne}/><br/>
     <input type="number" value={inputTwo} onChange={handleChangeTwo}/><br/>
     <div className="addSubtract">
     <button onClick={handleAddClick}>Add</button><br/>
     <button onClick={handleSubtractClick}>Subtract</button><br/>
     </div>
     <div className="multiDivide">
    <button onClick={handleMultiplyClick}>Multiply</button><br/>
     <button onClick={handleDivideClick}>Divide</button>
     </div>
    <button onClick={handleClearClick}>Clear</button>
    <h2>Calculation History:</h2>
    <ul key={number} style={{listStyleType: "none"}}>
     {
      calc.map((c) => <li>{c}</li>)
     }
    </ul>
    </>
  )
}
export default App