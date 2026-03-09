import React from 'react'

const Section2 = ({ children }) => {
    return (
        <div className='w-[90%] flex overflow-x-auto flex-col items-center gap-5 lg:flex-row  mt-10 lg:w-350 justify-between m-auto '>

            {children}
        </div>
    )
}

export default Section2
