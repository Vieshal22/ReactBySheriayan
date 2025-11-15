import React, { useState } from 'react'

const Counter = () => {


    const [Count, setCount] = useState(0)

    const increment = () => {
        setCount(Count + 1)
    }

    const decrement = () => {
        setCount(Count - 1)
    }

    return (
        <div>
            <h1>total count in {Count}</h1>
            <button onClick={() => {
                increment()
            }}>Increase</button>
            <button onClick={() => {
                if (Count > 0) {
                    decrement()
                }
            }}>Decrease</button>
        </div>
    )
}

export default Counter