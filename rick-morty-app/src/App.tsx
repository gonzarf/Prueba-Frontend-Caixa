
import { Route, Routes } from 'react-router-dom'
import './App.css'
import { Details } from './pages/Details'
import { Home } from './pages/Home'

function App() {

  return (
    <>
      <h1>Rick and Morty App</h1>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/character/:id" element={<Details />} />
      </Routes>
    </>
  )
}

export default App
