import { useState } from 'react'
import { Routes, Route } from 'react-router'
import './styles/App.css'

import { getUsers, getCharacters, createCharacter, createUsers, deleteCharacter, patchCharacter  } from './db'

import Nav from './components/Nav.jsx'
import Home from './pages/Home.jsx'

function App() {



  return (
    <> 
      <Nav />
      <Routes>
        
      </Routes>
    </>
  )
}

export default App
