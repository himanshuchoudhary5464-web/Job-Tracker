import React from 'react'
import { Link } from 'react-router'
import { useAuth } from '../context/AuthContext'

const FEATURES = [
  {
    title: "Track Every Stage",
    desc: "Keep every job and internship organized from Applied and OA to Interview, Offer, or Rejected.",
  },
  {
    title: "Fast Search & Filters",
    desc: "Filter instantly by status or type, sort your list, and search by company or role with debounced queries.",
  },
  {
    title: "Live Application Stats",
    desc: "See your total count and status breakdown at a glance as soon as you add, edit, or remove an entry.",
  },
];

const PREVIEW_BADGES = [
  { label: "Applied", style: "bg-blue-50 text-blue-700 border-blue-200" },
  { label: "OA", style: "bg-amber-50 text-amber-700 border-amber-200" },
  { label: "Interview", style: "bg-purple-50 text-purple-700 border-purple-200" },
  { label: "Offer", style: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  { label: "Rejected", style: "bg-rose-50 text-rose-700 border-rose-200" },
];

const LandingPage = () => {
    const {user,loading}=useAuth()


  return (
    <div className='min-h-screen bg-slate-50 text-slate-900 flex flex-col'> 
        <header className='bg-white border-b border-slate-200'>
            <div className='bg-white border-b border-slate-200'>
                <Link to={'/'} className='text-xl font-bold text-indigo-600'> Job tracker</Link>
                </div>
                
                <nav  className='flex items-center gap-3"'> 
                    {!loading&&
                    (user?
                    (<Link to={'/dashboard'} className=" bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition ">GO to DashBoard</Link>)
                    :(<> <Link to={'/login'} className='text-sm font-medium text-slate-700 hover:text-indigo-600 px-3 py-2 transition"' >Login</Link> <Link to={'/register'} className= 'bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition'>Get started</Link> 
                    </>))}
                </nav>

        </header>
        {/* hero section */}
        <main className='flex-1 max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24' >
            <div className='text-center max-w-2xl mx-auto'>

                <h1 className='text-3xl sm:text-5xl font-bold tracking-tight text-slate-900'>Track your job & internship hunt in one place</h1>
                < p className='mt-4 text-lg text-slate-600'> No more messy spreadsheets. Log applications, update interview
            rounds, and check your progress in seconds.</p>

            </div>

            <div className='mt-8 flex items-center justify-center gap-3 flex-wrap'>
            </div>

            {/*  */}
            <div className='mt-12 bg-white border border-slate-200 rounded-xl shadow-sm p-6 max-w-xl mx-auto text-center'>
                <p className='text-xs font-medium uppercase tracking-wide text-slate-500 mb-4'>
                   Built-in Status Pipeline 
                </p>

                <div className='flex flex-wrap justify-center gap-2'>
                    {PREVIEW_BADGES.map((badge)=>{
                       return <span key={badge.label}className={`rounded-full border px-3 py-1 text-xs font-medium ${badge.style}`}>
                            {badge.label}
                        </span>

                    })}
                </div>
            </div>

            {/* {} */}
        
        <section className='mt-16 grid grid-cols-1 md:grid-cols-3 gap-6'> 
            {FEATURES.map((feature)=>{
                <div key={feature} className='bg-white border border-slate-200 rounded-xl shadow-sm p-6'>
                    <h2 className='text-lg font-semibold text-slate-900'>{feature.title}  </h2>
                    <p className='mt-2 text-sm text-slate-600 leading-relaxed'>{feature.desc}</p>


                </div>
            })}
        </section>
            </main>
        <footer className='border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-500'>
            <h3>Developed by himanshu with ❤️ and chai</h3>
            <p><span>contact: <b>himanshuchoudhary6564@gmail.com</b></span></p>
        </footer>

           </div>

    

  )
}

export default LandingPage
