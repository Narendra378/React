import React from 'react'

import { useFormik } from 'formik'
import * as yup from 'Yup'

function Form() {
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
            gender:yup.string().required("this field is mandatory"),
            branch:yup.string().required("this field is mandatory"),
        }),
        onSubmit:(values)=>{
            console.log(values)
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
    </div>
  )
}

export default Form