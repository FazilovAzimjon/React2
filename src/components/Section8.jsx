import React from 'react'

const Section8 = ({ img,img1 }) => {
  return (
    <div className='lg:w-350 w-[100%] m-auto mt-10'>
      <img src={img} alt=""  className='w-full h-[800px] lg:block hidden'/>
      <img src={img1} alt=""  className='w-full  lg:hidden'/>
    </div>
  )
}

export default Section8
