import { useFormik } from "formik" 

function Formik() {
    const form =useFormik({
        initialValues:{
            Name:"",
            email:"",
            contactNo:"",

        },
        onSubmit:(values)=>{
            console.log(values)
        }
    })
  return (
    <div>
        <form onSubmit={form.handleSubmit}>
            <input type="text" {...form.getFieldProps('name')}/>
            <input type="email" {...form.getFieldProps('email')}/>
            <input type="number" {...form.getFieldProps('contactNo')}/>
            <button type="submit">submit</button>
        </form>

    </div>
  )
}


export default Formik