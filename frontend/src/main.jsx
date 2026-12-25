import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

 import { AuthProvider } from './context/AuthContext.jsx'

// const router=createBrowserRouter(
//     [
//       {
//         path:('/'),
//         element:<Navbar></Navbar>
//       },
//       {
//         path:("/dashboard"),
//         element: 
//           <ProtectedRoutes>


          
//           <Dashboard></Dashboard>
//           </ProtectedRoutes>
        
//       },
//       {
//         path:('/login'),
//         element:<Login></Login>
//       },
//       {
//         path:('/register'),
//         element:<Register></Register>
//       }
//     ]
//   )

createRoot(document.getElementById('root')).render(
  <StrictMode>

  



      <AuthProvider>

    <App/> 
      </AuthProvider>

    
  </StrictMode>,
)
