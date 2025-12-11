import React,{useState} from 'react'

function Size() {
    const [height,setSize]=useState(10);
    function positive(){
      setSize(height+10)
    }
    function negative(){
       setSize(height-10)
    }
  return (
    <div>
        <p style={{fontSize:height}}>narendra</p>
        <button onClick={positive}>pos</button>
        <button onClick={negative}>neg</button>
    </div>
  )
}

export default Size