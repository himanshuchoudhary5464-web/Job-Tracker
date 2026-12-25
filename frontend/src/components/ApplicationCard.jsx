import React from 'react'

const ApplicationCard = ({ application, onEdit, onDelet }) => {



  const date = application.appliedDate ? new Date(application.appliedDate).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  }) : null
  const STATUS_STYLES = {
  Applied: "bg-blue-50 text-blue-700 border-blue-200",
  OA: "bg-amber-50 text-amber-700 border-amber-200",
  Interview: "bg-purple-50 text-purple-700 border-purple-200",
  Offer: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Rejected: "bg-rose-50 text-rose-700 border-rose-200",
};
  return (
    <article className="bg-violet-600 border border-slate-200 rounded-xl shadow-sm hover:scale-105 transition duration-300 ease-in-out  p-5 m-1.5 flex flex-col justify-between gap-4" >
   
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">

          <h3 className="text-lg font-semibold text-slate-900 truncate">{application.company}</h3>
          <p className="text-sm text-slate-600 truncate"> Role:{application.role}</p>
        </div>
        <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium ${
              STATUS_STYLES[application.status] ||
              "bg-slate-100 text-slate-700 border-slate-200"
            }`}>{application.status}</span>

      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-600">
        <span className="rounded-md bg-slate-100 px-2 py-1 font-medium text-slate-700"> Type:{application.type}</span>
        {/* <span className="rounded-md bg-slate-100 px-2 py-1 font-medium text-slate-700" > Type:{application.type}</span> */}
        {application.location && <span className="rounded-md bg-slate-100 px-2 py-1  font-medium text-slate-700"> Location:{application.location}</span>}
        {
          date && <span className="text-slate-500"> {application.date}</span>
        }
      </div>

      {application.notes && <span className="mt-3 text-sm text-slate-600 line-clamp-3 bg-slate-50 rounded-lg p-2.5 border border-slate-100">{application.notes}</span>}

      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        {application.joblink && (<a  className="text-xs font-medium text-indigo-600 hover:text-indigo-700 hover:underline" href={application.joblink} targer="_blank" rel="noopener noreferrer"></a>)}


        <button className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition cursor-pointer"type='button' onClick={() => {
          onEdit(application)
        }}>Edit</button>

        <button className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-100 transition cursor-pointer" type='button' onClick={() => {
          onDelet(application._id)
        }}>Delete</button>
      </div>

    </article>
  )
}

export default ApplicationCard
