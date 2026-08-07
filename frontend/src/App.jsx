import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router'
import './styles/App.css'

import { getCharacters } from './db'

import Nav from './components/Nav.jsx'
import Home from './pages/Home.jsx'
import CharacterDetails from './pages/Character.jsx'
import LogInPage from './pages/Login.jsx'
import SignUpPage from './pages/Signup.jsx'

function App() {

  const [charas, setCharas] = useState([]);

  async function getData() {
    const data = await getCharacters();
    console.log(data)
    setCharas(data);
  }

  useEffect(() => {
    getData()
  }, [])

  return (
    <div className="bg-bgl min-h-screen"> 
      <Nav />
      <Routes>
          <Route path="/" element={<Home chara={charas}/>}/>
          <Route path="/characters/:id" element={<CharacterDetails/>}/>
          <Route path="/login" element={<LogInPage />}/>
          <Route path="/signup" element={<SignUpPage />}/>
      </Routes>
    </div>
  )
}

export default App
