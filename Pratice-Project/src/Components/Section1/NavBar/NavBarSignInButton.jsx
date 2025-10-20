import React from 'react'

const NavBarSignInButton = () => {
  return (
    <div className='bg-green-500 h-[40px] w-[100px] rounded-3xl gap-1 flex items-center p-3 text-white m-3  hover:bg-green-400'>
        <i className="ri-user-line"></i>
        <button className='cursor-pointer'>Sign In</button>
      
    </div>
  )
}

export default NavBarSignInButton
