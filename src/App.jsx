import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [color, setColor] = useState("");
  const [history, setHistory] = useState([]);
 const applyColor=()=> {

    const newColor=color;
    setColor(newColor)
    if(newColor.trim()!==""&& !history.includes(newColor)){
      setHistory([...history, newColor]);
    }
  }

  return (
    <div style={{backgroundColor:color ,minHeight:"100vh", padding:"20px" }}>
      <h1>Color Changer App</h1>
      <input type="text" placeholder='Enter the color name' value={color} onChange={ (e) => setColor(e.target.value)  } /> <br /><br />
      <button onClick={applyColor}> Add the Color To history</button>
      
      <h3>Color History</h3>  
      <div style={{display:"flex",gap:"10px",flexWrap:"wrap"}}>
      

        {history.map((col, index) => <div key={index} onClick={() => setColor(col)} style={{width:"50px", height:"50px", backgroundColor:col, border:"1px solid #000" ,borderRadius:"50%"}} title={col}></div>)}
        
      </div>
    </div>
  )
}

export default App
