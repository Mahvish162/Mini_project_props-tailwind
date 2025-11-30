import React from 'react'
import Section1 from './components/section1/Section1'
import Section2 from './components/section2/Section2';

const App = () => {
  const user=[
    {
      img:'https://i.pinimg.com/1200x/49/4e/23/494e2371471493e4ddbcafd8992ede68.jpg',
      intro:'',
      tag:'Satisfied'
    },
    {
      img:'https://i.pinimg.com/1200x/fc/e8/43/fce843b9441db1fd5aadb07a7346917e.jpg',
      intro:'',
      tag:'underServed'
    },
    {
      img:'https://i.pinimg.com/736x/38/ec/01/38ec01b2728560d4df5c019c7465cd41.jpg',
      intro:'',
      tag:'UnBanked'
    },
    {
      img:'https://i.pinimg.com/736x/38/77/2a/38772aeb9f145e6787ed62e97c643fb6.jpg',
      intro:'',
      tag:'UnBanked'
    },
    {
      img:'https://i.pinimg.com/736x/6e/86/57/6e865748148a01ace0c5c9a4855b7775.jpg',
      intro:'',
      tag:'UnBanked'
    }
  ]
  return (
    <div>
      <Section1 user={user}/>
      <Section2/>
    </div>
  )
}

export default App
