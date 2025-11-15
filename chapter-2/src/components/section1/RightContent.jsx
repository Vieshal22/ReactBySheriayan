import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {



    return (
        <div id='right' className='h-full w-2/3  p-6 flex gap-10 flex-nowrap overflow-x-auto'>
            {props.users.map((el, idx) => {
                return <RightCard key={idx} id={idx} img={el.image} idx={el.idx} name={el.name} intro={el.intro} tag={el.tag} />

            })}
        </div>
    )
}

export default RightContent