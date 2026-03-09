import React from 'react'

const Section9 = ({ name, children }) => {
    return (
        <div className='lg:w-350 w-[90%] m-auto mt-10'>
            <p className='lg:text-[48px] text-[24px] font-[500] text-center lg:text-start'>{name}</p>
            <div className='lg:flex flex-col items-center  flex gap-5 lg:gap-10 mt-5'>
                {children}
            </div>
        </div>
    )
}

export default Section9

