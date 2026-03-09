import React from 'react'

const Dex = ({ name, number, clock }) => {
    return (
        <div className='lg:flex flex-col gap-1 hidden  '>
            <p className="color-[#4D8F76]">{name}</p>
            <h1>{number}</h1>
            <p>{clock}</p>
        </div>
    )
}

export default Dex
