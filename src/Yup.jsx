import { useFormik } from 'formik'
import React from 'react'
import * as yup from 'Yup'

function Yup() {
    const loginForm =useFormik({
        initialValues:{
            username:" ",
            email:"",
            password:""
        },
        onSubmit:(values)=>{
            console.log(values);
        },
        validationSchema:yup.object({
            username:yup.string().required("This fied is mandatory"),

            email:yup.string().email("invalid email").required("This field is required"),
            password:yup.string().required("This field is required").min(8,"minimum length is 8").matches(/[a-z]/,"include smalls").matches(/[A-Z]/,"includes capitals").matches(/[0-9]/,"includes numbers").matches(/[^a-z A-Z 0-9]/,"includes special characters")
        })
    })

    
  return (
    <div>
        <h1>Login</h1>
        <form onSubmit={loginForm.handleSubmit} className=''>
        <input type='text'placeholder='name.... ' {...loginForm.getFieldProps("username")}></input>
        <br></br>
        {loginForm.touched.username && loginForm.errors.username}
        <br></br>
        <input type='email' placeholder='madhan@123' {...loginForm.getFieldProps("email")}></input>
        <br></br>
        {loginForm.touched.email &&<p className='t-dark'> {loginForm.errors.email}</p>}
        <br></br>
        <input type='password' placeholder='******...'{...loginForm.getFieldProps("password")}></input>
        <br></br>
        {loginForm.touched.password && loginForm.errors.password}
       <br></br>
        <button type='submit'>Login</button>
        </form>

    </div>
  )
}

export default Yup