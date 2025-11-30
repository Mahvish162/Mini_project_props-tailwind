import React from 'react'
import Nav from './Nav'
import Page1Content from './Page1Content';

const Section1 = (props) => {
  return (
    <div>
      <div className="h-screen w-full bg-white-900">
        <Nav/>
        <Page1Content user={props.user}/>
      
      </div>

    </div>
  )
}

export default Section1
