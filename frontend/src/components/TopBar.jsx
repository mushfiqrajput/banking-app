import React from 'react'
import { useNavigate } from 'react-router-dom';

function TopBar({userName}) {
  const navigate = useNavigate()
  const initial = userName ? userName.charAt(0).toUpperCase() : "?";
  return (
    <div className='max-w-screen flex font-serif justify-between shadow-sm rounded-lg h-12 items-center '>
     <div className='ml-4'>
      <p>Paytm App</p>
     </div>
     <div className="flex items-center space-x-3 mr-4">
        <span className="hidden sm:inline">Hello</span>
        <div className="w-10 h-10 rounded-full bg-gray-300 text-black-600 flex items-center justify-center font-bold">
          {initial}
        </div>
        <button className='bg-black text-white h-8 w-16 rounded-sm cursor-pointer hover:bg-gray-900'
          onClick={()=>{
            localStorage.clear()
           navigate('/signin')
          }}
        >Logout</button>
      </div>
      
    </div>
  )
}

export default TopBar
