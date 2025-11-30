import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div className='h-full flex overflow-x-auto flex-nowrap gap-10 rounded-4xl w-2/3 p-3'>
      
   { props.user.map(function(elem,idx){
        return <RightCard key={idx} id={idx} img={elem.img} tag={elem.tag}/>
    })}

    </div>
  )
}

export default RightContent
