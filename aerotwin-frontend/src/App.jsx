import { useState } from 'react'

function App() {
  const [x, setX] = useState(0.5)
  const [y, setY] = useState(0.5)
  const [z, setZ] = useState(0.1)
  const [t, setT] = useState(5)
  const [temp, setTemp] = useState(null)
  const [loading, setLoading] = useState(false)

  const predict = async () => {
    setLoading(true)
    try {
      const response = await fetch('http://127.0.0.1:8000/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ x, y, z, t })
      })
      const data = await response.json()
      setTemp(data.temperature)
    } catch (error) {
      alert('API connect aagala. Uvicorn run aagudha nu paarunga.')
    }
    setLoading(false)
  }

  return (
    <div style={{ fontFamily: 'sans-serif', textAlign: 'center', padding: '40px' }}>
      <h1>AeroTwin PINN Dashboard</h1>

      <p>X Position: {x}</p>
      <input type="range" min="0" max="1" step="0.01" value={x} onChange={(e) => setX(Number(e.target.value))} />

      <p>Y Position: {y}</p>
      <input type="range" min="0" max="1" step="0.01" value={y} onChange={(e) => setY(Number(e.target.value))} />

      <p>Z Thickness: {z}</p>
      <input type="range" min="0" max="0.2" step="0.01" value={z} onChange={(e) => setZ(Number(e.target.value))} />

      <p>Time (seconds): {t}</p>
      <input type="range" min="0" max="10" step="0.1" value={t} onChange={(e) => setT(Number(e.target.value))} />

      <br /><br />
      <button onClick={predict} style={{ padding: '10px 30px', fontSize: '18px' }}>
        {loading ? 'Predicting...' : 'Predict Temperature'}
      </button>

      {temp !== null && <h1>{temp}°C</h1>}
    </div>
  )
}

export default App
