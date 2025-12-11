import React,{useState} from 'react'


function UseStateDiv() {
    const [state,setState]=useState("white")
    function nari(){
        setState("white")
    }
    function mad(){
        setState("black")
    }
  return (
    <div>
        <h1>happy birthday Madhan</h1>
        <div className='border border-2 border-primary'style={{height:"325px",width:"325px",backgroundColor:state}}> </div>
        <button className='btn btn-success m-2' onClick={nari}>white</button>
        <button className='btn btn-primary m-2'onClick={mad}>dark</button>
    </div>
  )
}

export default UseStateDiv