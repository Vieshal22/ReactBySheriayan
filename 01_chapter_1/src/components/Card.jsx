import React from 'react'




const Card = (props) => {


    return (
        <div className=" w-[280px] h-fit bg-amber-300 rounded-xl m-5 p-5 flex-col  flex   justify-between  ">
            <div className="top flex items-center flex-col top-0">

                <h1 className=" font-semibold text-2xl">{props.name},{props.age}</h1>
                <img src={props.pic} alt="" className='h-[120px] w-[120px] rounded-full ' />


            </div>
            <div className="flex flex-col items-center  justify-between ">
                <h1 className="">Role: {props.job}</h1>
                <h2 className="">Experience:{props.experience}</h2>
                <h3 className="">skill:{props.skills.map((e) => {
                    return <h4 >{e}</h4>
                })}</h3>
            </div>
            <div className=" flex items-center justify-between border-t border-t-amber-50 p-1">
                <h1>${props.rate}/hr</h1>
                <button className='bg-amber-600 p-1 rounded-xs font-semibold  '>Hire</button>
            </div>
        </div>
    )
}

export default Card