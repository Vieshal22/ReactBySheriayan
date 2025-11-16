import React from 'react'

const Card = (props, idx) => {
    return (
        <a href={props.elm.url} target="_blank" >
            <div className="parent-div">
                <div key={idx} className=" h-50 w-50">
                    <img className='h-full w-full rounded-xl' src={props.elm.download_url} alt="" />
                </div>
                <h1 className="font-semibold ">{props.elm.author}</h1>
            </div>
        </a>
    )
}

export default Card