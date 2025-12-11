import React, { useState } from 'react'
import Child from './Child';
function Parent() {
    const[count,setCount]=useState(0);
    function nari(){
        setCount(count+1)
    }
  return (
    <div>
        <h1>hii[{count}]</h1>
        <button onClick={nari}>add</button>
        <Child name="coach">
        </Child>
    </div>
  )
}

export default Parent