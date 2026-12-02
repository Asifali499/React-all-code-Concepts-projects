import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [color, setColor] = useState("green")

  return (
    <>
      <div className="color-changer w-full h-screen duration-75" style={{ backgroundColor: color }}>
        <div className="color-container fixed flex flex-wrap justify-center inset-x-0 px-2 top-5">
          <div id='Bar' className="bar bg-amber-50 rounded-4xl">
          <button onClick={() => setColor("green")} style={{backgroundColor :"Green"}}>green</button>
          <button onClick={() => setColor("blue")} style={{backgroundColor :"Blue"}}>blue</button>
          <button onClick={() => setColor("pink")} style={{backgroundColor :"Pink"}}>pink</button>
          <button onClick={() => setColor("yellow")} style={{backgroundColor :"Yellow"}}>yellow</button>
          </div>
          
        </div>
      </div>
    </>
  )
}

export default App
