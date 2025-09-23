import React from "react"
import Login from "./componentes/Login"
import Profile from "./componentes/Profile"
import UserContextProvider from "./context/UserContextProvider"

 

function App() {

  return (
    <UserContextProvider>
       <h1>React with Context API</h1>
       <Login/>
       <Profile/>
    </UserContextProvider>
  )
}

export default App
