import React from 'react'

const Status_option=["Applied","OA","Interview","Offer","Rejected"]

const Type_option=["Interview","Job"]

const FilterBar = ({filters,onChange,onClear}) => {
    const isDirty= Boolean(
        filters.search||
        filters.status||
        filters.type||
        filters.sort!=="newest"
        
    )
    const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20";
    return (
        <section className="bg-violet-400 border border-slate-200 rounded-xl shadow-sm p-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3" >

                
        <input className={`${inputClass} sm:col-span-2 lg:col-span-4`} type="text"
        name="search"
        value={filters.search}
        onChange={(e)=>{
            onChange("search",e.target.value)
            
        }} placeholder=' Search by company or role and anything you want' />


        <select name="status" id="status"
        value={filters.status}
        onChange={(e)=>{
            onChange("status",e.target.value)
        }}>
            {Status_option.map((status)=>{
                return <option key={status} value={status}>
                    {status}
                </option>
            })}
             </select>

        <select name="type" id="type"
        onChange={(e)=>{
            onChange("type",e.target.value)
        }}>

            <option value="">All Types</option>
            {Type_option.map((type)=>{
                
                
                return <option key={type} value={type}
                >
                    {type}
                </option>
            })}
        </select>

        <select name="sort" id="sort" value={filters.sort}
        

        onChange={(e)=>{
            onChange('sort',e.target.value)
        }}
        
        >
            <option value="newest"> Newest First</option>
            <option value="oldest"> Oldest First</option>
            <option value="company"> Company</option>
            <option value="role"> Role (A-Z)</option>


        </select>
            <button type="submit" onClick={onClear} disabled={!isDirty}>
                Clear filters

            </button>





            </div>
    </section>
  )
}

export default FilterBar
