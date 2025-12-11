import React, { useState } from 'react'

function UseStateOpacity() {
    const [New,setNew]=useState(1)
    function hide(){
        if(New==1)
            setNew(0)
        else
            setNew(1);

    }
  return (
    <div>
        <p style={{opacity:New}}>Madhan </p>
        <button onClick={hide}>{New==0?"show":"Hide"}</button>
    </div>
  )
}

export default UseStateOpacity