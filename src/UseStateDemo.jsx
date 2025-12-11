import React, {useState} from 'react'

function UseStateDemo() {
    const [state,setState]=useState(0)
    function increase(){
        setState(state+1);
    }
    function decrement(){
        setState(state-1);
    }
    function reset(){
        setState(0)
    }
  return (
    <div className=''>
        <h1>Counter</h1>
        <p>current count:{state}</p>
        <button  onClick ={increase}     className='btn btn-danger'>Increment</button>
        <button  onClick={decrement} className='btn btn-secondary'>Decrement</button>
        <button onClick={reset}  className='btn btn-primary'>Reset</button>
    </div>
  )
}

export default UseStateDemo