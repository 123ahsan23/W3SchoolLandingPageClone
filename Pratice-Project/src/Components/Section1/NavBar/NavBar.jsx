import React from 'react'
import NavBar1 from './NavBar1'
import NavBar2 from './NavBar2'
import NavBarphoto from './NavBarphoto'
import NavBarTextBox from './NavBarTextBox'
import NavBarSignInButton from './NavBarSignInButton'

const NavBar = (props) => {
  return (

    <div className='h-[10%] w-full bg-white flex relative'>
      <NavBarphoto />
      {props.upper.map(function (elem, key) {
        return <NavBar1 name={elem.name} />
      })}

      <NavBarTextBox />

      <div className='flex'>
        {props.secondupper.map(function (elem1) {
          return <NavBar2 name={elem1.name} logo={elem1.logo} />
        })}
      </div>

      <NavBarSignInButton />

    </div>
  )
}

export default NavBar
