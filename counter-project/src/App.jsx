import { useState } from 'react'
import heroImg from './assets/hero.png'
import readctLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
 
let [counter, setCounter] = useState(15)
  // let counter =5;

  const addValue = () =>{
    console.log("value Added",Math.random()*100)
    // counter=counter+1;
    // console.log(counter);
    setCounter(counter => counter +1)
    setCounter(counter => counter +1)
    setCounter(counter => counter +1)
    setCounter(counter => counter +1)
    setCounter(counter => counter +1)
    // console.log(counter)
    
  }

  const removeValue =()=>{
    
     if(counter<=0){
      return 0;
    }
    else{
       counter =counter-1;
    setCounter(counter)
    }
  }


  return (
    <>
      <h1>Hii I am Asif</h1>
      <h2>Counter Value: {counter}</h2>
      <button
      onClick={addValue}
      >
        Add Value{counter}</button>
      <br />
      <button
      onClick={removeValue}
      >Remove Value</button>
    </>
  )
}

export default App
