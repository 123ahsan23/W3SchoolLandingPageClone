import React from 'react'
import NavBar from './NavBar/NavBar'
import Section1Top from './Section1Top'
import Section1center from './Section1center';
import Section1Bottom from './Section1bottom';

const Section1 = (props) => {
  console.log(props.name);

  return (
    <div className='h-screen w-full bg-gray-900'>
      <NavBar upper={props.upper} secondupper={props.secondupper} />

      <div className='flex gap-1.5'>
        {props.top.map(function (elem2) {
          return <Section1Top name={elem2.name} />
        })}
      </div>

      <Section1center />

      <Section1Bottom />





    </div>
  )
}

export default Section1
