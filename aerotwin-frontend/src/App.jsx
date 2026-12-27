import { useState } from 'react'
import MainLayout from './components/MainLayout'
import TurbineBlade from './components/TurbineBlade'
function App() {
  const [temp, setTemp] = useState(25)

  return (
    <MainLayout>
      <div style={{background:'white', margin:'20px', padding:'20px', borderRadius:'12px', textAlign:'center'}}>
        <h3>🌡️ Temperature</h3>
        <h1>{temp}°C</h1>
        <input type="range" min="0" max="100" value={temp} onChange={(e) => setTemp(e.target.value)} />
        <h2 style={{color: temp > 70 ? 'red' : 'green'}}>
          {temp > 70 ? '⚠️ HIGH HEAT' : '✅ NORMAL'}
        </h2>
        <TurbineBlade />
        <div style={{width:'300px', height:'100px', margin:'20px auto', backgroundColor:`rgb(${200+temp}, ${100-temp}, 50)`, color:'white', display:'flex', alignItems:'center', justifyContent:'center', borderRadius:'10px'}}>
          Plate Temp: {temp}°C
        </div>
      </div>
    </MainLayout>
  )
}

export default App
