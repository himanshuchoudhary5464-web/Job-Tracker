import React from 'react'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router'
import { Link,Navigate } from 'react-router'

const Register = () => {

    const [formData,setformData] = useState({
        username:'',
        
        email:'',
        passwrod:''
    })
    const [err, seterr] = useState('')
    const [submitting, setsubmitting] = useState(false)
    const {register ,user,loading } =useAuth()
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
            await register(formData)
            
            navigate('/dashboard')
        }
        catch(err)
        {
            console.log(err)
            seterr("registration not sucessfully happended ")
        }
        finally{
            setsubmitting(false)
        }
    }
      if(!loading && user){
          return <Navigate to='/dashboard' replace ></Navigate>
        }
  return (
    <div className='auth-conatiner min-h-screen bg-slate-50 flex flex-col items-center px-x py-12 '>
        {err&& <p className='err-msg'>{err}</p>}
          <Link to="/" className="text-2xl font-bold text-indigo-600 mb-6">
              Job Tracker
            </Link>
                
            <div  className="w-full max-w-md bg-white border border-slate-200 rounded-xl shadow-sm p-6 sm:p-8">
                <h1 className="text-2xl font-bold text-slate-900" >Create your account</h1>
        <p className="mt-1 text-sm text-slate-600">
            Start tracking your job & internship hunt
        </p>
        <form  onSubmit={handlesubmit} >
            <div>

            <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="username">enter username</label>
            <input  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            type="text" name='username' placeholder='enter your username' onChange={handlechange} required/>
            </div>
            <div>

            <label  className="block text-sm font-medium text-slate-700 mb-1" htmlFor="email">enter email</label>
            <input  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20" type="text" name='email' placeholder='enter your email' onChange={handlechange} required/>
            </div>
            <div>

            <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="email">enter password</label>
            <input  className="w-full rounded-lg border border-slate-300 px-3 py-2  mb-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20" type="password" name='password' placeholder='enter your passowrd' onChange={handlechange} required/>
            </div>

 <button className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium py-2.5 px-4 rounded-lg transition cursor-pointer" type='submit' disabled={submitting}> {submitting? " logging...":"Register"}  </button>


        </form>
        <p> Already have account ?<Link to="/login"> <b>login</b></Link></p>
            </div>
      
    </div>
  )
}

export default Register
