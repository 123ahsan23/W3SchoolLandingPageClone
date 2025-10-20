import React from 'react'

const Section1center = () => {
  return (
    <div className='h-[50%] w-full mt-10'>
      <h1 className='text-white flex justify-center items-center font-bold text-7xl pt-10 '>Learn to Code</h1>
      <h4 className='font-bold text-xl flex justify-center mt-5 text-amber-300'>With the world's largest web developer site.</h4>

      <input type="text" className=' ml-120 mt-8 w-[30%] h-[15%] rounded-full border-2 border-gray-400 outline-none pl-4 text-white' placeholder='Search our Tutorials, eg, HTML'/>
      
    </div>
  )
}

export default Section1center
