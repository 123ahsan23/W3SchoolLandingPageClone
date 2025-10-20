import React from 'react'
import 'remixicon/fonts/remixicon.css'

const NavBar1 = (props) => {
  return (
    <div className='flex items-center'>
        
        <h3 className='mt-2 ml-6 hover:bg-green-400 p-2 rounded-full cursor-pointer'>{props.name}</h3>
        <i className="ri-arrow-down-s-fill mt-2"></i>
      
    </div>
  )
}

export default NavBar1
