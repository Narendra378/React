import React from 'react'

function Child(props) {
    console.log("Child rendered");
  return (
    <div>
        <h2>{props.name}</h2>

    </div>
  )
}

export default Child