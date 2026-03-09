import React from 'react'

const Sectiondiv5 = ({img, name, about}) => {
  return (
    <div>
      <img src={img} />
      <h3 className='text-[12px] font-[500] text-[#A98C64]'>{name}</h3>
      <p className='text-[16px] font-[500] text-[#493E3E] w-[244px]' >{about}</p>
    </div>
  )
}

export default Sectiondiv5
