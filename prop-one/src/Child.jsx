import React from 'react'

const Child = (props) => {
  return (
    <div>
        <h1>Child</h1>
        <h2>My Name Is :{props.name}</h2>
        <h3>I'm {props.age} Year Olds</h3>
    </div>
  )
}

export default Child