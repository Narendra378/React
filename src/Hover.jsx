import React,{useState}from 'react'

function Hover() {
    const normal={
        color:"red"  
    }
    const inte ={
        color:"green"
    }
    const [color,setColor]= useState(normal)
    function mouseout(){
    setColor(normal)
    }
    function over(){
        setColor(inte)
    }
  return (
    <div>
        <h1>Hover</h1>
        <div style={color } onMouseOut={mouseout} onMouseOver={over}>
            <h2>Narendra</h2>
            <p>narendra is a good boy ,but my coach is a very puku ,very puku antey ney peydha very puku....... / please eliminate him.</p>
        </div>
    </div>
  )
}

export default Hover