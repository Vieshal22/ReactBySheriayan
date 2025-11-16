import React from 'react'
import { ArrowRight } from 'lucide-react'


const RightCardContent = (props,) => {


    return (

        < div className='absolute top-0 left-0 h-full w-full  p-5 flex justify-between flex-col ' >
            <h1 className='bg-white rounded-full h-10 w-10 flex justify-center items-center font-bold '>{props.id + 1}</h1>
            <div >

                <p className='lowercase text-white

                    '>{props.intro}.</p>
                <div className='flex justify-between'>

                    <button className='bg-blue-500 text-x  rounded-full px-8 py-3 text-white'>{props.tag}</button>
                    <button className='bg-blue-500 text-xl font-bold   px-3 py-3 rounded-full text-white'><ArrowRight /></button>
                </div>
            </div>


        </div >

    )
}

export default RightCardContent