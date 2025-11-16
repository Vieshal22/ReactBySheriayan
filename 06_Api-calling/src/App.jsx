import React, { useState } from 'react'
import axios from 'axios'

const App = () => {


  /* 
    fetch method

  const getData = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/todos/1')

    const data = await response.json()
    console.log(data)

  }

  */


  const [Data, setData] = useState([])
  const getData = async () => {
    const response = await axios.get('https://jsonplaceholder.typicode.com/users')

    console.log(response.data)

    setData(response.data)


  }

  return (
    <div>
      <button onClick={getData}>Get Data</button>
      {Data.map((e, idx) => {
        return <h1>Hello {e.name} {idx + 1}</h1>
      })}
    </div>
  )
}

export default App