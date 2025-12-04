import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ProductDashboard from './ProductDashboard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <ProductDashboard />
    </>
  )
}

export default App
