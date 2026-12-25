import React from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router'

import { useState,useEffect } from 'react'
import api from '../api/axios'

import StatsCards from '../components/StatsCards'
import ApplicationForm from '../components/ApplicationForm'
import ApplicationCard from '../components/ApplicationCard'
import FilterBar from '../components/FilterBar'
const intital_filters={
    search:'',
    status:'',
    type:'',
    sort:'newest'
}
const Dashboard = () => {
    const [application, setapplication] = useState([])
    const [stats, setstats] = useState(null)
    const [filters, setfilters] = useState(intital_filters)
    const [loadingapps, setloadingapps] = useState(true)
    const [error, seterror] = useState('')
 

    // ui states

    const [isFormOpen, setisFormOpen] = useState(false)
    const [editingapp, seteditingapp] = useState(null)
    const [submitting, setsubmitting] = useState(false)
    const [formerror, setformerror] = useState('')
    const [debounced, setdebounced] = useState('')
    
    const handleAddclick= ()=>{
        seteditingapp(null)
        setformerror('')
        setisFormOpen(true)
        
    }

    const handleEditClick=(app)=>{
       
        seteditingapp(app)
        setformerror('')
        setisFormOpen(true)
    }
    const handleFromCancle=()=>{
      
        setisFormOpen(false)
        seteditingapp(null)
        setformerror('')
    }

    const handleFSubmit=async (payload)=>{
        setsubmitting(true)
        setformerror('')
      
        try{
            if(editingapp)
            {

              const res=  await api.patch(`/update/${editingapp._id}`,payload)
          
            }
            else{
                await api.post('/application',payload)
            }
            setisFormOpen(false)
            seteditingapp(null)
            await Promise.all([fetchappication(filters,debounced),fetchstats()])
         
        }
        catch(err)
        {
            setformerror(err.response?.data?.message|| "not able to sace application")
        }
        finally{
            setsubmitting(false)
        }
    }
    const handleDelete=async (id)=>{
        if(!window.confirm("Delete this application")) return 
      
        seterror("")
        try{
          await  api.delete(`/delete/${id}`)
            
// if deleted card if open in edit form
            if(editingapp?._id===id)
            {
                handleFromCancle()
            }
               await Promise.all([fetchappication(filters,debounced),fetchstats()])
        }
        catch(err)
        {

           
            setformerror(err.response?.data?.message|| "not able to save application")

        }
        
    }

    const fetchstats= async function () {
        try{
            const response=await api.get('/getappstats')
         
           setstats({
  totalCount: response.data.totalCount ?? 0,
  ...(response.data.stats ?? {}),
});
            
            
        }
        catch(err)
        {
            
            console.error("not able to fetch stats",err)
        }
        
        
    }
    
    const fetchappication= async function(currentFilters,searchText)
    {
        setloadingapps(true)
        seterror('')
        try{
             const params={}
           

            if(searchText.trim())
            {
                params.search=searchText.trim()
            }

            if(currentFilters.status)
            {
                params.status=currentFilters.status
            }

            if(currentFilters.type)
            {
                params.type=currentFilters.type
            }

            if(currentFilters.sort)
            {
                params.sort=currentFilters.sort
            }
            
            const res=await api.get('/getapp',{params})
        
          setapplication(res.data.app)
        }
        catch(err)
        {
            seterror(err)
          
        }
        finally{
            setloadingapps(false)
        }
     
    }
     useEffect(() => {
            fetchstats()
        }, [])

        useEffect(() => {
      
            fetchappication(filters,debounced)
        }, [debounced,filters.status,filters.type,filters.sort])
        
        useEffect(() => {
            
            
            const timer=setTimeout(() => {
                setdebounced(filters.search)
            }, 400);
           
        
            return ()=>{

                clearTimeout(timer)
            }
        }, [filters.search])

      
        const handleFilterchange=(name,value)=>
        {
          
            setfilters((prev)=>(
                {...prev,[name]:value}
            ))
        }
        const handleClearFilter=()=>{
            setfilters(intital_filters)
            setdebounced('')
        }
          const hasActiveSearchOrfilter= Boolean(
            filters.search.trim()|| filters.status|| filters.type
        )
    
    
    const {user, logout}=useAuth()
   


    const navigate=useNavigate()

   async function handlelogout()
    {
        try{

            await logout()
            navigate('/login')  
        }
        catch(err)
        {
          
        }
    }
    

  return (
    <div className='dashboard-container'>

        
        <header className='dashboard-header'>
            <div className='flex gap-5 align-middle justify-around mt-3 '>

            <h2 className='text-3xl font-bold text-blue-500'> <b>Dashbaord </b></h2>
            <StatsCards stats={stats}></StatsCards>
            </div>
            <div className=' flex items-center justify-around mt-3.5'>
                <span className='font-bold bg-amber-500 rounded-full w-40 pl-10 hover:bg-blue-700 hover:scale-105 transition duration-300 ease-in-out'>welcome  <strong>{user.username}</strong></span>
                <button  className='font-bold bg-white border border-slate-500 rounded-2xl  hover:scale-105 transition duration-300 ease-in-out  w-24 h-10' onClick={handlelogout}>logout</button>
            </div>
        
            {error &&<p> no applicatoon found</p>}

            {loadingapps ?  (<p>applications are loading</p>) :(
                <p>loaded:{Array.isArray(application)?application.length:0}items

            </p>) }

        </header>
            <FilterBar className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6" filters={filters} onChange={handleFilterchange} onClear={handleClearFilter} ></FilterBar>
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2  m-2 rounded-lg shadow-sm transition cursor-pointer" type='button' onClick={handleAddclick}>
                Add Application
            </button>

            {isFormOpen&& <ApplicationForm
            editingApp={editingapp} onsubmit={handleFSubmit}
            onCancle={handleFromCancle}
            submitting={submitting}
            formerror={formerror}
            ></ApplicationForm>}

            {error && <p className='error-text'>no application found</p>}

            {
                loadingapps? (<p>applications are loading</p>):application.length===0?(<p>
                    {hasActiveSearchOrfilter?"No matching applcations found":"NO appication yet . Add applications tp starts!"}
                </p>)
                :(<section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-1.5 mb-2.5">

                    {application.map((app)=>{
                       return <ApplicationCard key={app._id} 
                        application={app}
                        onEdit={handleEditClick}
                        onDelet={handleDelete}
                        
                        
                        ></ApplicationCard>
                    })}
                     </section>)
            }
            
            
      
    </div>
  )
}

export default Dashboard
