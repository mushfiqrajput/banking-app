import React from 'react'
import { useState } from 'react'
import axios  from 'axios'
import { useNavigate } from 'react-router-dom'
function Users() {
  const navigate = useNavigate()
  const [user,setUser] = useState("")
  const [users,setUsers] = useState([])
  const handleChange = (e)=>{
    setUser(e.target.value)
  }
  const handleClick = async (e)=>{
      e.preventDefault()
   try {
    const res = await axios.get('http://localhost:3000/api/v1/user/bulk?filter='+user)
    setUsers(res.data.user)
   } catch (error) {
      console.log(error)
   }
      
  }
  return (
    <div className='mt-12  mr-10'>
      <div><b>Users</b></div>
      <div>
        <input 
        className='h-10 w-full rounded-sm  mt-2 border border-gray-200'
        placeholder='Seach users ..' 
        type="text"
        name="user"
        value={user}
        onChange={handleChange}
        /></div>
      <button className='h-8 bg-black hover:bg-gray-800 text-white w-32 rounded-sm mt-4 cursor-pointer' onClick={handleClick}>Search</button>
      <div className="mt-4">
        {users.map(u => (
          <div key={u._id} className="p-2 border-b justify-between items-center flex border-gray-200">
            {u.firstName} {u.lastName} ({u.email})
            <button className='h-8 bg-black text-white cursor-pointer hover:bg-gray-800 rounded-md w-32' 
            onClick={()=>{navigate('/send?id='+u._id+'&name='+u.firstName)}}>Send money</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Users
