import React from 'react'

const App = () => {

  localStorage.setItem('name', 'vishl')

  const name = localStorage.getItem('name')
  console.log(name)


  localStorage.removeItem('n')


  const user = localStorage.getItem('user')

  console.log(JSON.parse(user))





  return (
    <div></div>
  )
}

export default App