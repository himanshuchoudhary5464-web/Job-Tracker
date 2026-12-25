import React from 'react'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate ,Link,Navigate} from 'react-router'

const Login = () => {

    const [formData,setformData] = useState({
        email:'',
        password:''
    })
    const [err, seterr] = useState('')
    const [submitting, setsubmitting] = useState(false)
    const {login,user,loading } =useAuth()
    const navigate=useNavigate()




    function handlechange(e)
    {
        
        setformData({...formData,[e.target.name]:e.target.value})
    }
    async function handlesubmit(e)
    {
        e.preventDefault()
        seterr('')
        setsubmitting(true)
      
        try{
        const logindata=    await login(formData)
           
            navigate('/dashboard')
        }
        catch(err)
        {
            console.log(err)
            seterr("username or password is wrong")
        }
        finally{
            setsubmitting(false)
          
        }
    }

    if(!loading && user){
      return <Navigate to='/dashboard' replace ></Navigate>
    }
  return (
    <div className='auth-conatiner min-h-screen bg-slate-50 flex flex-col items-center  px-x py-12 '>
        <Link to="/" className="text-2xl font-bold text-indigo-600 mb-6">
      Job Tracker
    </Link>
    <div className="w-full max-w-md bg-white border border-slate-200 rounded-xl shadow-sm p-6 sm:p-8">
        <h1 className="text-2xl font-bold text-slate-900" >welcome back</h1>
        <p className="mt-1 text-sm text-slate-600">
            sign in to manage your application
        </p>
        <form  onSubmit={handlesubmit} >
          
            <div>

            
            <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">enter email</label>
            <input type="text" name='email' placeholder='enter your email' value={formData.email} onChange={handlechange} required 
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
           />
            
            </div>

            <div>

            <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">enter password</label>
            <input type="password" name='password' value={formData. password} placeholder='enter your passowrd' onChange={handlechange} required
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"/>
            </div>

            <button className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium py-2.5 px-4 rounded-lg transition cursor-pointer" type='submit' disabled={submitting}> {submitting? " logging...":"login"}  </button>


        </form>
        {err&& <p className='err-msg mt-6 text-center text-sm text-red-600 '>{err}</p>}
        <p className="mt-6 text-center text-sm text-slate-600" > Dont  have account ?<Link  to="/register"> <b>register</b></Link></p>
      
    </div>
    </div>
  )
}

export default Login
