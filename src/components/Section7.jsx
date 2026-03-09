import React from 'react'

const Section7 = ({img,children}) => {
  return (
    <div className='lg:w-350 w-[90%] m-auto mt-20 flex justify-between items-center'> 
         <img src={img} className='w-[600px] hidden lg:block' alt="" />
         {children}
    </div>
  )
}

export default Section7
