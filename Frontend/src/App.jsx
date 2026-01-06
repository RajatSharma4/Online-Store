import React, { useState } from 'react'
import Navbar from './components/Navbar'
import { Outlet } from 'react-router-dom'
import UserContext from "./utils/UserContext"
import {Provider} from "react-redux"
import appStore from './store/store'


const App = () => {

  const [userName, setUserName] = useState("Rajat Sharma")



  return (
   <Provider store={appStore}>
     <UserContext.Provider value={{name: userName, setUserName}}>
      <div>
        <Navbar />
        <Outlet />
      </div>
    </UserContext.Provider>

   </Provider>
  )
}

export default App
