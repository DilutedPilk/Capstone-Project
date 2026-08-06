import { useState } from 'react'
import { Routes, Route } from 'react-router'
import './styles/App.css'

import { getUsers, getCharacters, createCharacter, createUsers, deleteCharacter, patchCharacter  } from './db'

import Nav from './components/Nav.jsx'

function App() {
  return (
    <> 
      <Nav />
    </>
  )
}

export default App
