import React from 'react'

const Section6 = ({ name, children }) => {
    return (
        <div className='lg:w-350 w-[90%] m-auto mt-10'>
            <p className='lg:text-[48px] text-[24px] text-center lg:text-start font-[500]'>{name}</p>
            <div className='mt-10 flex flex-wrap justify-between  gap-10 lg:flex-row flex-col'>
                {children}
            </div>
        </div>

    )
}






export default Section6
