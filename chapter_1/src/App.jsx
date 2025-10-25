import React from 'react'
import Card from './components/Card'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <>
      <Navbar />
      <Card user="vishal" skill="React" />
    </>
  )
}

export default App