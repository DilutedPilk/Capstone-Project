import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router'
import './styles/App.css'

import { getUsers, getCharacters, createCharacter, createUsers, deleteCharacter, patchCharacter  } from './db'

import Nav from './components/Nav.jsx'
import Home from './pages/Home.jsx'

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
    <div className="bg-bgl"> 
      <Nav />
      <Home chara={charas}/>
    </div>
  )
}

export default App
