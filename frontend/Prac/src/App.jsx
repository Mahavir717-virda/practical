import { useState } from 'react'
import { Router, Route } from "react"

function App() {

  return (
    <>
    <Router>
      <Route path="/" />
      <Route path="/apply" />
      <Route path="/my-leaves" />
      <Route path="/hr" />
    </Router>
    </>
  )
}

export default App
