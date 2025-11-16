import React from 'react'
import axios from 'axios'
import { useState } from 'react'
import { useEffect } from 'react'
import Card from './components/Card.jsx'





const App = () => {


  const [Data, setData] = useState([])
  const [Page, setPage] = useState(1)

  const getData = async () => {
    const Response = await axios.get(`https://picsum.photos/v2/list?page=${Page}&limit=30`)

    const newData = Response.data

    setData(newData)

    console.log(newData)

  }

  useEffect(() => {
    getData()
  }, [Page])


  let printData = <h3 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">"Loading..."
  </h3>
  if (Data.length > 0) {
    printData = Data.map((elm, idx) => {
      return <Card elm={elm} />
    })
  }


  return (
    <div className='bg-black  h-screen overflow-auto text-white p-10 '>

      <div className="flex flex-wrap gap-5 justify-around items-center ">
        {printData}
      </div>
      <div className="flex justify-center gap-10 mt-10">
        <button onClick={() => {
          setPage(Page - 1)
          setData([])
        }} className="bg-amber-400 active:scale-95 rounded-xl text-2xl text-black font-semibold px-5 gap-5 py-3">Previous</button>
        <button className="bg-gray-700 text-white text-2xl rounded-xl px-5 py-3 gap-5">Page {Page}</button>
        <button onClick={() => {
          setPage(Page + 1)
          setData([])
        }} className="bg-amber-400 active:scale-95 rounded-xl text-2xl text-black font-semibold px-5 gap-5 py-3">Next</button>
      </div>
    </div>

  )
}
export default App