import React from 'react'

const Section = ({ children }) => {
  return (
    <div className="lg:flex   items-center justify-between lg:w-full w-[90%]  lg:max-w-350 m-auto ">
      {children}
    </div>
  )
}

export default Section
