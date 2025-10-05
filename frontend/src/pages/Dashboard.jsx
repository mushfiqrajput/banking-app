import React, { useState, useEffect } from 'react';
import TopBar from '../components/TopBar';
import Balance from '../components/Balance';
import Users from '../components/Users';
import axios from 'axios';

function Dashboard() {
  const userName = localStorage.getItem("userName") || "";
  const [balance, setBalance] = useState(0); // default to 0

  useEffect(() => {
    const fetchBalance = async () => {
      try {
        const token = localStorage.getItem("token"); // get token
        const res = await axios.get('http://localhost:3000/api/v1/account/balance', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setBalance(res.data.balance);
      } catch (error) {
        console.error("Error fetching balance:", error);
      }
    };

    fetchBalance();
  }, []);

  return (
    <div>
      <TopBar userName={userName}/>
      <div className='ml-8 mt-4'>
        <Balance amount={balance} /> {/* use fetched balance */}
        <Users />
      </div>
    </div>
  );
}

export default Dashboard;
