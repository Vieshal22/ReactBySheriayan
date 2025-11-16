import React, { useState } from 'react'

const Form = () => {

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
    return (
        <div className="bg-black w-1/2 h-screen  flex justify-center items-center p-5">


            <form className='bg-gray-900 w-2/3 h-1/2 flex justify-between items-center flex-col border-4 border-white rounded-2xl p-5  '
                onSubmit={(e) => {
                    submitHandler(e)
                }}
                action="">
                <h1 className='text-white text-2xl font-semibold'>NOTE PAD</h1>
                <input
                    className=' bg-gray-700 p-5  text-white w-full rounded border-4 border-amber-50 text-xl font-semibold '
                    type="text"
                    placeholder='enter name'
                    value={Author}
                    onChange={(e) => {
                        setAuthor(e.target.value)
                    }} />
                <input
                    className=' bg-gray-700 p-5  text-white w-full h-1/3 rounded border-4 border-amber-50 text-xl font-semibold'
                    type="text"
                    placeholder='enter notes'
                    value={Note}
                    onChange={(e) => {
                        setNote(e.target.value)
                    }} />
                <button className='text-grey-900 px-5 py-2 rounded font-semibold bg-white' >Submit</button>
            </form>

        </div >
    )
}

export default Form