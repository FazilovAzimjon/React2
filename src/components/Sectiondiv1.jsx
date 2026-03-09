import React from 'react'

const Sectiondiv1 = ({ name, surname, text }) => {
    return (
        <div className='lg:w-350 m-auto flex flex-col gap-5 w-[90%]'>
            <p className='lg:text-[48px] text-[24px] lg:text-start text-center font-[500]' >{name}</p>
            <div className='flex flex-col gap-2'>
                <p className='lg:text-[24px] text-[16px] text-center font-[500] lg:text-start'>{surname}</p>
                <p className='text-[16px] w-[355px] lg:w-full text-center m-auto font-[500] lg:text-start text-[#A98C64]' >{text}</p>
            </div>
        </div>
    )
}

export default Sectiondiv1
