import React,{useState} from 'react'
import { FaMoon } from "react-icons/fa";
import { FaSun } from "react-icons/fa";

function UseStateBackground() {
    const [Moon,setMoon]=useState(false)

    function sun(){
        setMoon(!Moon)
    }
    // const moon={
    //     background:"white",
    //     color:"black"
    // }
    // const sun1={
    //     background:"black",
    //     color:"white"
    // }

  return (
    
    <div style={Moon?{
        background:"black",
        color:"white"
    }:{
        background:"white",
        color:"black"
    }}>
        <h1>Theme Changer</h1>
        {!Moon?
        <FaMoon style={{height:"25px",width:"25px"}} onClick={sun}/>:
        <FaSun style={{height:"25px",width:"25px"}} onClick={sun} />
        }
        <h1>Home</h1>
        <p>Welcome to Home Page</p>
    </div>
  )
}

export default UseStateBackground