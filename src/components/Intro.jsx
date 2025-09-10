import React, { use, useContext } from 'react'
import UserContext from '../context/UserContext';

function Intro() {
    let {user} = useContext(UserContext);
    if(!user) {
        return <h1 className="">YOU ARE NOT LOGGED IN</h1>
    }

  return (
    <div className='flex gap-6 items-center'>
      <img src={user.img} alt="" className="h-18 w-18 rounded-full object-cover" />
      <div className="">
        <div className="">{user.name}</div>
        <div className="">{user.email} </div>
      </div>
    </div>
  )
}

export default Intro
