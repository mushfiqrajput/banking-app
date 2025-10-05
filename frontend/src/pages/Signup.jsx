  import React, {useState} from 'react'
  import axios from "axios"
import {Link} from 'react-router-dom'
  function Signup() {

    const [personalDetails,setPersonalDetails] = useState({
        firstName: "",
        lastName:"",
        email:"",
        password:""
    })
    function handleChange(e){
      setPersonalDetails({
        ...personalDetails,
        [e.target.name]: e.target.value
      })
    }

   async function handleSubmit(e)
    {
        e.preventDefault()

        try {
          const res = await axios.post('http://localhost:3000/api/v1/user/signup',
            personalDetails,{
            headers:{
              "Content-Type":"application/json"
            }
          })
          console.log("Response:",res.data)
        } catch (error) {
          console.log(error)
        }
    }
    return (
      <div className='flex font-serif  items-center h-screen w-screen justify-center bg-gray-100'>
        <div className='h-134 w-80  shadow-xl rounded-md flex flex-col p-4 '>
        <h1 className='font-bold text-3xl flex  justify-center'>Signup</h1>
        <p className='text-gray-400 p-4'>Enter your details to create an account</p>
        <form onSubmit={handleSubmit} className='flex flex-col'>
          <label htmlFor="">First Name</label>
          <input 
          placeholder='john'
          name="firstName"
          value={personalDetails.firstName}
          onChange={handleChange}
          type="text"
          className='bg-gray-200 placeholder-gray-350 w-52 mt-2 h-8 rounded-sm shadow-sm border-1 border-gray-300 focus:outline-none focus:border-black' />
        
          <label className='mt-3' htmlFor="">Last Name</label>
          <input 
          placeholder='doe' 
          name="lastName"
          value={personalDetails.lastName}
          onChange={handleChange}
          type="text" 
          className='bg-gray-200 placeholder-gray-350 w-52 mt-2 h-8 rounded-sm shadow-sm border-1 border-gray-300 focus:outline-none focus:border-black' />

          <label className='mt-3' htmlFor="">Email</label>
          <input 
          placeholder='john@gmail.com' 
          name="email"
          value={personalDetails.email}
          onChange={handleChange}
          type="text" 
          className='bg-gray-200 placeholder-gray-350 w-52 mt-2 h-8 rounded-sm shadow-sm border-1 border-gray-300 focus:outline-none focus:border-black' />
        
          <label className='mt-3' htmlFor="">Password</label>
          <input  
          type="text"
          name="password"
          value={personalDetails.password}
          onChange={handleChange}
          className='bg-gray-200  w-52 mt-2 h-8 rounded-sm shadow-sm border-1 border-gray-300 focus:outline-none focus:border-black' />
        

        <button className='w-auto mt-4 rounded-lg h-10 bg-black text-white '>Submit</button>
        <p className='mt-4 text-gray-500'>
       Already have an account  ? 
        <Link to="/signin">   Signin  </Link>
      </p>
      </form>
      </div>
      
      </div>
    )
  }

  export default Signup
