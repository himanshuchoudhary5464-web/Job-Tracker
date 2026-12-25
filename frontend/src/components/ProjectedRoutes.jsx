import React from 'react'
import {Navigate } from 'react-router'
import { useAuth } from '../context/AuthContext'

const ProtectedRoutes = ({children}) => {
   
    const {user ,loading}=useAuth()
   

    
    
    if(loading)
    {
        return <p>loading... ho raha hai bhai</p>
    }
    if(!user)
    {
        return <Navigate replace to='/login'></Navigate>
    }
    
  return children
}

export default ProtectedRoutes
