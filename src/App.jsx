import React, { useContext } from 'react'
import Profile from './components/Profile';
import UserContext from './context/UserContext';

function App() {
  const {setUser} = useContext(UserContext);
  function loginHandler() {
      setUser({name: 'smrita', email: 'smrita@gmail.com', img: 'https://plus.unsplash.com/premium_photo-1670071482460-5c08776521fe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHVzZXJ8ZW58MHx8MHx8fDA%3D'})
  }

  return (
    <>
    <div className="border-b py-3 ">
      <div className="flex mx-auto justify-between max-w-4xl">
        <h3 className="">Context API</h3>
        <div className="">
          <button onClick={loginHandler} className="">Login</button>
        </div>
      </div>
    </div>

    <div className="mt-44 max-auto mx-w-4xl">
      <Profile />
    </div>

    </>
  )
}

export default App;
