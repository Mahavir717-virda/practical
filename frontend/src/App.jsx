import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Home from './pages/Home'
import ApplyLeave from './pages/Apply'

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home />}/>
          <Route path="/apply" element={<div>Apply Page</div>} />
          <Route path="/my-leaves" element={<div>My Leaves</div>} />
          <Route path="/hr" element={<div>HR Page</div>} />
        </Routes>
      </Router>
    </>
  )
}

export default App
