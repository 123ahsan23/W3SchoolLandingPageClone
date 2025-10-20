import React from 'react'
import Section1 from './Components/Section1/Section1'
import Section2 from './Components/Section2/Section2'

const App = () => {
  const upper = [
    {
      name: "Tutorials"
    },
    {
      name: "References"
    },
    {
      name: "Exercises",
    },
    {
      name: "Certificates"
    }
  ]

  const secondupper = [
    {
      name: "For Teachers",
    },
    {
      name: "Upgrades"
    },
    {
      name: "Get Certified"
    }
  ]

  const top = [
    {
      name: "HTML"
    },
    {
      name: "CSS"
    },
    {
      name: "JavaScript"
    },
    {
      name: "SQL"
    },
    {
      name: "PYTHON"
    },
    {
      name: "JAVA"
    },
    {
      name: "PHP"
    },
    {
      name: "PHP"
    },
    {
      name: "HOW TO"
    },
    {
      name: "W3.CSS"
    },
    {
      name: "C"
    },
    {
      name: "C#"
    },
    {
      name: "BOOTSTRAP"
    },
    {
      name: "REACT"
    },
    {
      name: "MYSQL"
    },
    {
      name: "JQUERY"
    },
    {
      name: "EXCEL"
    },
    {
      name: "XML"
    }



  ]


  return (
    <div>
      <Section1 upper={upper} secondupper={secondupper} top = {top} />


    </div>
  )
}

export default App
