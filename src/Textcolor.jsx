import React,{useState} from 'react'

function Textcolor() {
    const [nari,setNari]=useState("Red")
    function green(){
        setNari("green")
    }
    function orange(){
        setNari("orange")
    }
  return (
    <div>
        <h1 style={{color:nari}}>K.Narendra</h1>
        <button onClick={green}>green</button>
        <button onClick={orange}>orange</button>
    </div>
  )
}

export default Textcolor