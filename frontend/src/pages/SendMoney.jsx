import axios from 'axios'
import React, { useState } from 'react'
import { useSearchParams } from 'react-router-dom'

function SendMoney() {
  const [amount, setAmount] = useState(0)
  const [searchParams] = useSearchParams()
  const id = searchParams.get("id")
  const name = searchParams.get("name")
  const initial = name ? name.charAt(0).toUpperCase() : "?"
  const token = localStorage.getItem("token");
  const handleClick = async (e) => {
    e.preventDefault()

    try {
      const token = localStorage.getItem("token")
      const res = await axios.post(
        "http://localhost:3000/api/v1/account/transfer",
        {
          amount: Number(amount),
          to: id
        },
        {
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}` // if your authware expects JWT
          }
        }
      )

      console.log("Transfer success:", res.data)
      alert("Money sent successfully!")
    } catch (error) {
      console.error("Transfer error:", error.response?.data || error.message)
      alert("Transfer failed: " + (error.response?.data?.msg || error.message))
    }
  }

  return (
    <div className="bg-gray-200 font-serif flex items-center justify-center w-full h-screen">
      <div className="h-auto w-64 bg-white shadow-md rounded-md p-4">
        <p className="text-center text-xl font-bold mt-4">Send Money</p>
        <div className="mt-10 ml-8 flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-blue-300 text-black flex items-center justify-center font-bold">
            {initial}
          </div>
          <p className="font-medium">{name}</p>
        </div>
        <p className="mt-4">Amount in rupees</p>
        <input
          name="amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="h-8 w-full border rounded-sm border-gray-300"
          type="number"
        />
        <button
          onClick={handleClick}
          className="h-8 cursor-pointer hover:bg-red-300 w-full mt-4 rounded-sm bg-red-400 text-white"
        >
          Send
        </button>
      </div>
    </div>
  )
}

export default SendMoney
