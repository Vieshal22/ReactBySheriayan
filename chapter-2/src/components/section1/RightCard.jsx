import React from 'react'
import { ArrowRight } from 'lucide-react'
import RightCardContent from './RightCardContent'

const RightCard = (props) => {

    return (
        <div className='h-full w-80 overflow-hidden  shrink-0 relative rounded-4xl '>
            <img src={props.img} alt="" className='object-cover h-full w-fulls' />
            <RightCardContent id={props.id}  tag={props.tag} name={props.name} intro={props.intro} />
        </div>
    )
}

export default RightCard