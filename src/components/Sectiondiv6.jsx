import React from 'react'

const Sectiondiv6 = ({ img, name, about }) => {
    return (
        <div className='flex flex-col gap-2'>
            <div className='flex justify-center lg:justify-start'>
                <img src={img} alt="" />
            </div>
            <h3 className='lg:text-[24px] text-[20px] text-[#493E3E] font-[700] w-[335px] m-auto text-center lg:text-start lg:w-[420px]'>{name}</h3>
            <p className='lg:text-[16px] text-[14px] text-[#493E3E] font-[400] w-[335px] m-auto text-center lg:text-start lg:w-[420px]'>{about}</p>
        </div>
    )
}

export default Sectiondiv6
