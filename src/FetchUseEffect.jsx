import React ,{useState,useEffect}from 'react'

function FetchUseEffect() {
    const[products,setData]=useState([])
   
    useEffect(()=>{
    fetch("https://fakestoreapi.com/products")
    .then(res=>res.json())
    .then(data=>setData([...data]))

    },[])
  return (
    <div>
        <h1>fecting data</h1>
        {
         products.map((a)=>(
            <>
            <h1>{a.title}</h1>
            <img src={a.image}></img>
            </>
         ))
        }
    </div>
  )
}

export default FetchUseEffect