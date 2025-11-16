import React, { useState } from 'react'
import Form from './Components/Form'


const App = () => {

  const [Note, setNote] = useState("")

  const [Author, setAuthor] = useState("")

  const [Task, setTask] = useState([])



  const submitHandler = (e) => {
    e.preventDefault()
    const newTask = [...Task]
    newTask.push({ Author, Note })


    setTask(newTask)

    setAuthor("")
    setNote("")



  }

  const removeNote = (idx) => {

    const newTask = [...Task]
    newTask.splice(idx, 1)
    setTask(newTask)


  }

  return (
    <div className=" flex">
      <Form />


    </div>

  )
}

export default App