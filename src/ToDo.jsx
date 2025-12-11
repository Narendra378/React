import React,{useState} from 'react'

function ToDo() {
    const [data,setData]=useState("")
    const [list,setList]=useState([ ])
  return (
    <div>
        <input type='text' placeholder='ex:abcd' onChange={(em)=>{setData(em.target.value)}} value={data}></input>
        <button onClick={()=>{setList([data,...list]);setData("")}}>ADD</button>
        <ul>
            {
                list.map((item)=>(
                    <li>{item}</li>
                ))
            }
        </ul>
    </div>
  )
}

export default ToDo