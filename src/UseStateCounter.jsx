import React,{useState} from 'react'

function UseStateCounter() {
    const [nari,setNari]=useState(0);
    function Add(){
        setNari(nari+1);
    }
    function sub(){
        setNari(nari-1);
    }
  return (
    <div>
        <h1>{nari}</h1>
        <button className='btn btn-primary m-2' onClick={Add}> UpCounter</button>
        <button className='btn btn-secondary m-2' onClick={sub}>DownCounter</button>

    </div>
  )
}

export default UseStateCounter