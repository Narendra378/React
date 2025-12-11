import React,{useState} from 'react'

function Home1() {
    const [nari,setNari]=useState({
        name:"",
        email:"",
        gender:"",
        state:"",
    })
    function eng(){
      alert(nari.name +"   "+ nari.email +" "+ nari.gender+" "+state)
    }
  return (
    <div>
        <input type='text' placeholder='ex:abcd' onChange={(emp)=>setNari({...nari,name:emp.target.value})}></input>
        <input type='email' placeholder='123@gmail.com' onChange={(emp)=>setNari({...nari,email:emp.target.value})}></input>
        <input type='radio' name='gender' value="male" onChange={(emp)=>setNari({...nari,gender:emp.target.value})}></input> male:
         <input type='radio' name='gender' value="female" onChange={(emp)=>setNari({...nari,gender:emp.target.value})}></input>female:
         <select onChange={(emp)=>setNari({...nari,state:emp.target.value})}>
            <option value="Ap">ap</option>
            <option value="TG">TG</option>
         </select>
        <button onClick={eng} >Submit</button>
    </div>
  )
}

export default Home1