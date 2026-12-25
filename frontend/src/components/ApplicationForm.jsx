import React from 'react'
import { useEffect ,useState} from 'react'

const Status_Options=["Applied","Interview","OA","Offer","Rejected"]

const Type_option=["Internship","Job"]
const Initail_from={
    
    company:'',
    role:'',
    status:'',
    location:'',
    joblink:'',
    notes:'',
    appliedDate:'',

}
const ApplicationForm = ({
    
    editingApp,
    onsubmit,
    onCancle,
    submitting,
    formError
}) =>{
    const [formData, setformData] = useState(Initail_from)
  

    useEffect(() => {
        if(editingApp)
            {
             
                setformData({
                    company:editingApp.company||'',
                    role:editingApp.role||'',
                    status:editingApp.status||'',
                    type:editingApp.type||'',
                    location:editingApp.location||'',
                    joblink:editingApp.joblink||'',
                    notes:editingApp.notes||'',
                    applied:editingApp.appliedDate? editingApp.appliedDate.slice(0,10):'',
                })
            } 
            else{
                setformData(Initail_from)
            }   
    }, [editingApp])

    const handlechange=(e)=>{
        const {name, value}=e.target
        setformData((prev)=>({
            ...prev,[name]:value
        }))
    }
    const handleSubmit=(e)=>{

        e.preventDefault()
       
      
        const payload={
            company:formData.company.trim(),
            role:formData.role.trim(),
            status:formData.status,
            type:formData.type,
            location:formData.location.trim(),
            joblink:formData.joblink.trim(),
            notes:formData.notes.trim(),

        }
        if(formData.appliedDate)
        {
           payload.appliedDate=formData.appliedDate
            
        }
        onsubmit(payload)
      
    }

    const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"; 
  const labelClass = "block text-sm font-medium text-slate-700 mb-1";
  return (
    <div
    onClick={() => !submitting && onCancle()}
    className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4"
  >

   
    <form onClick={(e) => e.stopPropagation()} className="w-full   max-w-lg max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-xl shadow-xl p-6 space-y-4" onSubmit={handleSubmit} >

        <h3 className="text-lg font-semibold text-slate-900">{editingApp?"Edit application":"Add New application"}</h3>
        {
            formError&& <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {formError}
        </div>
            
        }
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className={labelClass} htmlFor='company'>company</label>
            <input className={inputClass} type="text" id="company"
            name="company" value={formData.company}
            onChange={handlechange}
            required 
            placeholder='microsoft'           
            />
            </div>
        <div>
            <label className={labelClass} htmlFor='role'>role</label>
            <input  className={inputClass} type="text" id="role"
            name="role" value={formData.role}
            onChange={handlechange}
            required 
            placeholder='Sde intern'           
            />
            </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4"> 
            <label  className={labelClass} htmlFor='status'>status</label>
            <select className={inputClass} name="status" id="status" value={formData.status} onChange={handlechange}>
                hell0
                {Status_Options.map((option)=>{
                 
                   return <option key={option} value={option}>{option}</option>
                })}
            </select>
            </div>

        <div>
            <label className={labelClass} htmlFor='type'>type</label>
            <select className={inputClass} name="type" id="type" value={formData.type} onChange={handlechange}>
                {Type_option.map((option)=>{
                   return <option key={option} value={option}>{option}</option>
                })}
            </select>
            </div>

             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className={labelClass} htmlFor='location'>location</label>
            <input className={inputClass} type="location" id="location"
            name="location" value={formData.location}
            onChange={handlechange}
            required 
            placeholder='jaipur'           
            />
            </div>

             <div>
            <label  className={labelClass} htmlFor='appliedate'>applied Date</label>
            <input className={inputClass}  type="date" id="appliedDate"
            name="appliedDate" value={formData.appliedDate}
            onChange={handlechange}
            required 
            placeholder='jaipur'           
            />
            </div>

             <div>
            <label className={labelClass} htmlFor='joblink'>Job link</label>
            <input className={inputClass} type="url" id="joblink"
            name="joblink" valur={formData.joblink}
            onChange={handlechange}
           
            placeholder='htttpjob.com'           
            />
            </div>
             <div>
            <label className={labelClass} htmlFor='Notes'>Notes</label>
            <textarea className={inputClass} style={{resize:"none",textAlign:"center"}} name="notes" id="notes" rows="3" value={formData.notes} onChange={handlechange} placeholder='referrel,oa deadline,.... '></textarea>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">

                <button className="rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed px-4 py-2 text-sm font-medium text-white shadow-sm transition cursor-pointer" type='submit' disabled={submitting}>
                    {submitting?"saving..":editingApp?"update application":"add application"}

                </button>
                <button className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 transition cursor-pointer"
        type='button' onClick={onCancle} disabled={submitting}>


                    cancel
                </button>

            </div>
            {!submitting && <p>application added sucessfully</p>}




    </form>
     </div>
  )
}

export default ApplicationForm
