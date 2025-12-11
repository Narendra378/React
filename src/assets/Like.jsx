import React,{useState} from 'react'
import { FaHeart } from 'react-icons/fa'

function Like() {
    const [col,setCol]=useState(false);
    const [count,setCount]=useState(0);
    function red(){
        setCol(!col)
        if(col==false){
            setCount(0);
        }
        else{
            setCount(1);
        }
    }
    
  return (
    <div>
      <h1>  Like</h1>
    <FaHeart size={75} color={col?"red":"pink"} onClick={red}></FaHeart>
   <p>{count}</p>
    </div>
  )
}

export default Like