import React from 'react'

const Sectiondiv2 = ({ name, surname }) => {
    return (

        <div className='border border-[#A98C64] w-[240px] h-[100px] rounded-[25px] flex flex-col gap-1 items-center justify-center'>
            <p className='text-[24px] font-[500] text-[#493E3E]'>{name}</p>
            <p>{surname}</p>
        </div>
    )
}

export default Sectiondiv2
