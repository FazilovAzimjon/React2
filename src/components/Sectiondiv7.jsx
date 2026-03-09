import React from 'react'

const Sectiondiv7 = ({ name, about, text }) => {
  return (
    <div className='flex flex-col gap-5 '>
      <h2 className='text-[16px] font-[400] text-[#493E3E] w-[335px]  lg:w-[645px]'>{name}</h2>
      <p className='lg:text-[24px] text-[20px] font-[700] text-[#4D8F76] w-[335px] lg:w-[645px]'>{about}</p>
      <p className='text-[16px] font-[400] text-[#493E3E] w-[335px] lg:w-[645px]'>{text}</p>
    </div>
  )
}

export default Sectiondiv7
