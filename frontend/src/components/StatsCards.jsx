import React from 'react'

const StatsCards = ({stats}) => {
    
    if(!stats)
    {

        return <p>loading...</p>
    }
    const cards=[
        {  label:"Total",
        value:stats.totalCount,accent: "text-slate-900"},
        
        {label:"Applied",value:stats.Applied,accent: "text-slate-900"},
        {label:"OA",value:stats.OA,accent: "text-blue-600"},
        {label:"Interview",value:stats.Interview,accent: "text-amber-600"},
        {label:"Offer",value:stats.Offer,accent: "text-emerald-600"},
        {label:"Rejected",value:stats.Rejected,accent: "text-rose-600"},
    ]
    

  
  return (
    <section className="stats-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 ">
        {cards.map((card)=>{
         
           return <div key={card.label} className="bg-white border border-slate-200 rounded-xl shadow-sm p-4" >

                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{card.label} </p>
                <p className={`mt-2 text-2xl font-bold ${card.accent}`}>{card.value} </p>


            </div>
        })}
    </section>
  )
}

export default StatsCards
