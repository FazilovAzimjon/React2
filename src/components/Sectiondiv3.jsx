import React from 'react'

const Sectiondiv3 = ({name, surname}) => {
  return (
    <div className='flex flex-col gap-2 lg:w-350 m-auto mt-5 w-[90%]'>
      <p className='text-[20px] lg:text-start text-center  font-[500]' >{name}</p>
      <p className='text-[16px] w-[335px] m-auto lg:text-start text-center lg:w-full  font-[500] text-[#A98C64]'>{surname}</p>
    </div>
  )
}

export default Sectiondiv3
