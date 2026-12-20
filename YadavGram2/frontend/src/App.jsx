import React from 'react'
import {Route, Routes} from 'react-router-dom'
import SignUp from './pages/SignUp.jsx'
import Login from './pages/Login'
import {Toaster} from 'react-hot-toast'
import ForgotPassword from './pages/ForgotPassword.jsx'
export const serverUrl = "http://localhost:8000"

const App = () => {
  return (
    <>
    
    <Routes>
      <Route path='/signup' element={<SignUp/>} />
      <Route path='/login' element={<Login/>} />
      <Route path='/forgot-password' element={<ForgotPassword />} />
    </Routes>
    <Toaster />
    </>
    
  )
}

export default App
