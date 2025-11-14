import React from 'react'
import { Routes, Route } from 'react-router'
import HomePage from './pages/HomePage.jsx'
import CreatePage from './pages/CreatePage.jsx'
import NoteDetails from './pages/NoteDetails.jsx'
import './index.css'
import { Toaster } from 'react-hot-toast'
import toast from 'react-hot-toast'

const App = () => {
  return (
    <div className='relative h-full w-full'>
      <Toaster />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/notes/:id" element={<NoteDetails />} />
      </Routes>
    </div>
  )
}

export default App
