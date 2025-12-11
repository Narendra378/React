import React, { useRef } from 'react'

function REf() {
    const inputRef = useRef(null)

     const focousInput=()=>{
        inputRef.current.focus();
     }
  return (
    <div>
        <input type='text' placeholder='example' className='m-5'></input>
        <button onClick={focousInput}>submit</button>

    </div>
  )
}

export default REf