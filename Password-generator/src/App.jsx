import { useState,useCallback ,useEffect} from 'react'

import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")

  const generatePassword = useCallback(() =>{
    let pass = ""
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
    if(numberAllowed){
      str += "0123456789"
    }
    if(charAllowed){
      str += "!@#$%^&*()_+"
    }
for(let i=1; i<=length; i++){
  let randomIndex = Math.floor(Math.random() * str.length+1)
  pass += str[randomIndex]
}
setPassword(pass)

  },[length,numberAllowed,charAllowed,setPassword]) 
    
useEffect(() => {
  generatePassword()
},[length,numberAllowed,charAllowed,generatePassword])


  return (
    <>
      <div className="hero ">
        <h1 className="text-4xl font-bold  ">Password Generator</h1>
        <div className='input flex rounded-lg overflow-hidden '>
          <input type= "text" value={password} id='textx' placeholder='password' /> 
        <button onClick={() => navigator.clipboard.writeText(password)} className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'>Copy</button>
        
        </div>
      <div className='range'><input type="range"
        min={8}
        max={100}
        value={length}
        className='cursorPointer'
        onChange={(e) => {setLength(e.target.value)}}
         />
         <label >Length : {length}</label></div>

         <div className='checker'><input type= "checkbox" defaultChecked={numberAllowed}
         id='numberInput' onChange={(e) => {setNumberAllowed(!numberAllowed);}} />
         <label htmlFor='numberInput'>Include Numbers</label>
         
         <input type= "checkbox" defaultChecked={charAllowed}
         id='charInput' onChange={(e) => {setCharAllowed(!charAllowed);}} />
         <label htmlFor='charInput'>Include Characters</label>

         </div>
         
         
      </div>
    </>
  )
}

export default App
