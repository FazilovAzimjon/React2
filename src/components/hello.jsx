import React from 'react'


const Hello = ({ children }) => {
    return (
        <nav className='flex items-center justify-between px-4 py-2 '>
            {children}
        </nav>
    )
}

export default Hello
