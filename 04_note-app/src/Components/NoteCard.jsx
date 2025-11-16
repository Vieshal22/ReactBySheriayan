import React from 'react'

const NoteCard = () => {
    return (
        <div className="w-1/2 bg-gray-800 p-10 gap-10  flex flex-col items-center ">
            <h1 className="text-3xl font-semibold text-white">Your Notes</h1>
            <div className="h-full w-full flex flex-wrap justify-around gap-5">

                {Task.map((e, idx) => {
                    return <div key={idx} className=" border-amber-300 h-1/4 w-1/4 rounded-2xl border-4 bg-gray-300 flex justify-around items-center flex-col">
                        <h1 className='text-black font-semibold'></h1>
                        <h1 className="text-gray-700 text-2xl font-semibold flex flex-col items-center p-2">{e.Author}</h1>
                        <h1 className="text-black text-2xl font-semibold flex flex-col items-center p-2">{e.Note}</h1>
                        <button onClick={() => {

                            removeNote(idx)
                        }} className="bg-red-600 text-white font-bold rounded px-2 text-xl">Delete</button>
                    </div>
                })}


            </div>



        </div>
    )
}

export default NoteCard