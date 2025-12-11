import React ,{useState,useEffect}from 'react'

function UseEffectExample() {
    const[data,setData]=useState(0)
    const[items,setItems]=useState(0)

     function Nari(){
        setData(data+1);
     }
     function mani(){
        setItems(items-1);
     }
     useEffect(()=>{
        console.log("true");
     },[data,items])
  return (
    <div>
        <h1>{data}</h1>
        <p>{items}</p>
        <button onClick={Nari}>CLICK</button>
        <button onClick={mani}> sub</button>

    </div>
  )
}

export default UseEffectExample