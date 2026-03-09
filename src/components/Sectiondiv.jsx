import React from 'react'

const Sectiondiv = ({ name, surname, button, button1 }) => {
    return (
        <div className='lg:flex flex-col gap-5 mt-10 flex'>
            <p className='lg:text-[60px] text-[28px] font-[600]'>{name}</p>
            <p>{surname}</p>
            <div className='lg:flex lg:flex-row  items-center flex-col flex gap-5'>
                <button className='px-5 py-3 bg-[#4D8F76] rounded-[50px] text-[white]'>{button}</button>
                <button className='border border-[#4D8F76] rounded-[50px] text-[#4D8F76] px-5 py-2'>{button1}</button>
            </div>
        </div>
    )
}

export default Sectiondiv
