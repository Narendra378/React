import React, { useState } from 'react'

import { useFormik } from 'formik'
import * as yup from 'Yup'

function Form() {
    const [data,setData]=useState([
  {
    name: "Aarav Kumar",
    email: "aarav.kumar@example.com",
    C_Number: "9876543210",
    gender: "Male",
    branch: "CSE"
  },
  {
    name: "Sneha Reddy",
    email: "sneha.reddy@example.com",
    C_Number: "9876501234",
    gender: "Female",
    branch: "ECE"
  },
  {
    name: "Rohan Singh",
    email: "rohan.singh@example.com",
    C_Number: "9123456780",
    gender: "Male",
    branch: "EEE"
  },
  {
    name: "Ananya Sharma",
    email: "ananya.sharma@example.com",
    C_Number: "9012345678",
    gender: "Female",
    branch: "IT"
  },
  {
    name: "Vikram Das",
    email: "vikram.das@example.com",
    C_Number: "9988776655",
    gender: "Male",
    branch: "MECH"
  },
  {
    name: "Pooja Rao",
    email: "pooja.rao@example.com",
    C_Number: "9090909090",
    gender: "Female",
    branch: "CSE"
  },
  {
    name: "Karthik Naidu",
    email: "karthik.naidu@example.com",
    C_Number: "9123901290",
    gender: "Male",
    branch: "CIVIL"
  },
  {
    name: "Megha Jain",
    email: "megha.jain@example.com",
    C_Number: "9345678901",
    gender: "Female",
    branch: "ECE"
  },
  {
    name: "Sahil Verma",
    email: "sahil.verma@example.com",
    C_Number: "9001122334",
    gender: "Male",
    branch: "CSE"
  },
  {
    name: "Lakshmi Priya",
    email: "lakshmi.priya@example.com",
    C_Number: "8887766554",
    gender: "Female",
    branch: "IT"
  },
]);
    const loginForm=useFormik({
        initialValues:{
            name:'',
            email:'',
            C_Number:'',
            gender:'',
            branch:''

        },
        validationSchema:yup.object({
            name:yup.string().required("this field is required"),
            email:yup.string().email("invalid email").required("This field is required"),
            C_Number:yup.number().required("This field is mandatory").min((10),"min digits 10"),
            
            branch:yup.string().required("this field is mandatory"),
        }),
        onSubmit:(values)=>{
            setData([...data,values]);
        }
    })

  return (
    <div className='border border-dark m-5 d -flex'>
        <form onSubmit={loginForm.handleSubmit} >
            <h1> Personal Details</h1>
            <input type="text" placeholder='ex:narendra'{...loginForm.getFieldProps("name")}></input>
            <br></br>
            {loginForm.touched.name && loginForm.errors.name}
            <br></br>
            <input type='email' placeholder='EX:nari@123'{...loginForm.getFieldProps("email")}></input>
            <br></br>
            {loginForm.touched.email && loginForm.errors.email}
            <br></br>
            <input type='number' placeholder='9059076730'{...loginForm.getFieldProps("C_Number")}></input>
            <br></br>
            {loginForm.touched.C_Number && loginForm.errors.C_Number}
            <br></br>
            <input type='radio' id='male' name='gender'{...loginForm.getFieldProps("gender")}></input>male
            <input type='radio' id="female" name='gender'{...loginForm.getFieldProps("gende")}></input>female
            <br></br>
            {loginForm.touched.gender && loginForm.errors.gender}
            <br></br>
        
           <p>Branch:<select {...loginForm.getFieldProps("branch")}>
                <option value='cse'> cse</option>
                <option value='ece' >ece</option>
                <option value='eee'>eee</option>
                <option value='civil'>civil</option>
            </select></p>
            <br></br>
            {loginForm.touched.branch && loginForm.errors.branch}
             <br></br>
            <button type='submit' className=' btn btn-primary'>Submit</button>
        </form>

        <h1>DATA</h1>
       {
        data.map((b)=>(
            <>
            <h4>{b.name}</h4>
            <p>{b.email}</p>
            <p>{b. C_Number}</p>
            <p>{b.gender}</p>
            <p>{b.branch}</p>
            </>
        ))
       }
    </div>
  )
}

export default Form