import React, {useState} from 'react'
import axios from "axios"
import {Link,useNavigate} from 'react-router-dom'

function Signin() {
  const navigate = useNavigate()
  const [personalDetails,setPersonalDetails] = useState({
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
        const res = await axios.post('http://localhost:3000/api/v1/user/signin',
          personalDetails,{
          headers:{
            "Content-Type":"application/json"
          }
        })
        console.log("Response:",res.data)

        localStorage.setItem("token",res.data.token)
        localStorage.setItem("userName", res.data.firstName)
        localStorage.setItem("userId", res.data._id);
        navigate("/dashboard")
      } catch (error) {
        if (error.response) {
          console.error("Error Response:", error.response.data)
        } else {
          console.error("Error:", error.message)
        }
      }
  }
  return (
    <div className='flex font-serif  items-center h-screen w-screen justify-center bg-gray-100'>
      <div className='h-auto w-80  shadow-xl rounded-md flex flex-col p-4 '>
      <h1 className='font-bold text-3xl flex  justify-center'>Signin</h1>
      <p className='text-gray-400 p-4'>Enter your details to login into your account</p>
      <form onSubmit={handleSubmit} className='flex flex-col '>
      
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
        type="password"
        name="password"
        value={personalDetails.password}
        onChange={handleChange}
        className='bg-gray-200  w-52 mt-2 h-8 rounded-sm shadow-sm border-1 border-gray-300 focus:outline-none focus:border-black' />
      

      <button className='w-auto mt-32 rounded-lg h-10 bg-black text-white '>Submit</button>
    
    
      <p className='mt-4 text-gray-500'>
       Dont have an account ? 
        <Link to="/signup">    Signup  </Link>
      </p>
    </form>
    </div>
  
    </div>
  )
}

export default Signin