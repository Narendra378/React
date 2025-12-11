import React,{useState}from 'react'

function Home() {
    const[name,setClass]=useState("")
  return (
    <div className=''>
        <input type='text' placeholder='ex:abcd' id='inp' onChange={(emb)=>setClass(emb.target.value)}></input>
        <h1>{name}</h1>
    </div>
  )
}

export default Home