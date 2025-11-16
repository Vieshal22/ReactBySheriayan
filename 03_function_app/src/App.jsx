import { useState } from 'react'
import React from 'react'
import Counter from './Counter'

const App = () => {

  const [User, setUser] = useState({ uname: "Vieshal", age: 20, group: 3 })

  const newUser = () => {
    const newUser = { ...User }
    newUser.uname = "vishal"
    newUser.age = newUser.age + 1
    console.log(newUser)
    setUser(newUser)
    // console.log(User)
  }


  return (
    <div>
      <h1> my name is {User.uname} and my age is {User.age}</h1>
      <button onClick={() => {
        newUser()
      }}>clickMe</button>
    </div>
  )
}

export default App