import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1content = (props) => {


    return (
        <div className='py-3 px-18  flex justify-around gap-10 h-[90vh] '>
            <LeftContent />
            <RightContent users={props.users} />

        </div>
    )
}

export default Page1content