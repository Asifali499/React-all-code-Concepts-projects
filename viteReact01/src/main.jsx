import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

function MyApp(){
  return(
   <div>
    <h1>
      custom app vite inside main using functon call
    </h1>
   </div> 
  )
}

createRoot(document.getElementById('root')).render(
  <>
  {MyApp()}
    <MyApp/>
    <App />
    
  </>
)
