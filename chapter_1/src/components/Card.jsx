import React from 'react'

const Card = (props) => {
    return (
        <div className='bg-red-300 text-5xl text-black font-semibold m-3 p-3 rounded-xl '>
            <h1>My name is {props.user}</h1>
            <h1>I am Learning {props.skill}</h1>
        </div>
    )
}

export default Card
