import React from 'react'

const Section1Top = (props) => {
  return (
    <div className='h-[10%]  uppercase flex items-center gap-1 '>
        <h4 className='text-white m-3 hover:bg-black '>{props.name}</h4>

    </div>
  )
}

export default Section1Top
