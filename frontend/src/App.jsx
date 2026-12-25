import React from 'react'
import Register from './pages/Register'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'

import LandingPage from './pages/LandingPage'
import { createBrowserRouter,RouterProvider,Navigate } from 'react-router'

import ProtectedRoutes from './components/ProjectedRoutes'

const router=createBrowserRouter(
    [
      {
        path:('/'),
        element:(<div>
        <LandingPage></LandingPage>
       
          </div>
        )
      },
      {
        path:("/dashboard"),
        element: 
          <ProtectedRoutes>


          
          <Dashboard></Dashboard>
          </ProtectedRoutes>
        
      },
      {
        path:('/login'),
        element:<Login></Login>
      },
      {
        path:('/register'),
        element:<Register></Register>
      },{
        path:"*",
        element:<Navigate to= '/' replace></Navigate>
      }
    ]
  )


const App = () => {
  
  return (
    
      <RouterProvider router={router}></RouterProvider>
    
  )
}

export default App
