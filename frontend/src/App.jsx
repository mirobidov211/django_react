import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [data, setData] = useState("Yuklanmoqda...")

  useEffect(() => {
    // Djangodan ma'lumotni olib kelish
    fetch("http://127.0.0.1:8000/api/hello/")
      .then((res) => res.json())
      .then((json) => setData(json.message))
      .catch((err) => console.error("Xatolik yuz berdi:", err))
  }, [])

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Django + React Loyihasi</h1>
      <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '10px', display: 'inline-block' }}>
        <p>Backenddan kelgan javob:</p>
        <h2 style={{ color: '#007bff' }}>{data}</h2>
      </div>
    </div>
  )
}

export default App