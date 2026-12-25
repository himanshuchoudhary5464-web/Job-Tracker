import mongoose from "mongoose";
import applicationMOdel from "../models/application.model.js";

import userModel from "../models/user.model.js";


async function createApplication(req, res) {

    const userid = req.user.userId
  
    Object.keys(req.body).forEach((key) => {
        if (typeof req.body[key] == "string" && req.body[key].trim() === "") {
            req.body[key] = undefined
        }
    })


    const { company, role, type, status, location,
        salary, joblink, appliedDate } = req.body

    const existingApp = await applicationMOdel.findOne({
        createdBy: userid,
        company: company.trim(),
        role: role.trim(),

    })
    if (existingApp) {
        return res.status(409).send({
            msg: "form already saved"
        })
    }

    try {

        const newapplication = await applicationMOdel.create({
            company, role, type, status, location, salary, joblink, appliedDate,
            createdBy: userid
        })

        res.status(201).send({
            msg: "application created sucessfully",
            application: newapplication
        })
    }
    catch (err) {
     
        res.status(500).send({ msg: "internal server err " })
    }
}
async function getApplication(req, res) {
    try {
       
    
        const { status, type, search, sort } = req.query
        console.log(sort)


        const userid = req.user.userId

        const baseQueryObj = { createdBy: userid }
        if (status && status != "All") {
            baseQueryObj.status = status
        }
        if (type && type != "All") {
            baseQueryObj.type = type
        }

        if (search) {
            baseQueryObj.$or = [
                { company: {$regex: search, $options: "i" } },
                { role: { $regex: search, $options: "i" } },
                { status: { $regex: search, $options: "i" } },
                { type: { $regex: search, $options: "i" } },
                { location: { $regex: search, $options: "i" } },

            ]
        }
       let sortOption = { createdAt: -1 };

if (sort === "oldest") {
  sortOption = { createdAt: 1 };
} else if (sort === "company") {
  sortOption = { company: 1 };
} else if (sort === "role") {
  sortOption = { role: 1 };
}

      
        const application = await applicationMOdel.find(baseQueryObj).sort(sortOption)

        
        if (application.length === 0) {
  return res.status(200).json({ app: [], count: 0 });
}
        res.send({
            app:application,
            count:application.length
        })
    }
    catch (err) {
       
        return res.status(500).send({
            msg: "not found any application"
        })
    }
}
async function getSingleApplication(req, res) {
    const userid = req.user.userId
    const id = req.params.id
    try {

        const newapplication = await applicationMOdel.findOne({ _id: id, createdBy: userid, }).select('-password')
        if (!newapplication) {
            return res.status(404).send({
                msg: "app is not find || please enter correct id"
            })
        }
       
        res.status(200).send({
            msg: "application find sucessfully",
            newapplication: newapplication
        })
    }
    catch (err) {
        
    }
}
async function updateAppliction(req, res) {

    const userid = req.user.userId
    const id = req.params.id

    const allowed = ["company", "role", "type", "status", "location", "salary", "jobLink", "notes", "appliedDate"];
    const updated = {}

    for (const field of allowed) {
        if (req.body[field] !== undefined) {
            updated[field] = req.body[field]
        }
    }
    try {
        const updatedapplication = await applicationMOdel.findOneAndUpdate({ _id: id, createdBy: userid },

            { $set: updated },
            { returnDocument: "after", runValidators: true }
        )
        if (!updateAppliction) {
            return res.status(404).send({
                msg: "application not found "
            })
        }
        res.status(200).send({
            updatedapp: updatedapplication
        })
    }
    catch (err) {
        res.status(404).send({
            msg: "update on valid part "
        })
       
    }
}
async function deletApplication(req, res) {

    const userid = req.user.userId
    const id = req.params.id

    try {

        const deletedapp = await applicationMOdel.deleteOne({
            _id: id,
            createdBy: userid
        })
      
        res.status(200).send({
            msg: "application deleted sucessfully"
        })
    }
    catch (err) {
      
        return res.status(500).send({
            msg: "id is incorrect "

        })
    }


}
async function getApplicationStats(req, res) {
    const userid=req.user.userId
    
    try{
        
        const stats= await applicationMOdel.aggregate([
            {
                $match:{
                    createdBy: new mongoose.Types.ObjectId(userid)
                },},
                {
                    $group:{
                        _id:"$status",
                        count:{$sum:1}
                    }
                },
                
                
                
            ])
        
            
            const formattedStatus={
                Applied:0,
                OA:0,
                Interview:0,
                Offer:0,
                Rejected:0
            }
            let totalCount=0
            
            stats.forEach((item)=>{
                formattedStatus[item._id]=item.count
                totalCount += item.count
            })
            
       
            
        return    res.status(200).send({
                stats:formattedStatus,
                totalCount
            })
        }
        catch(err)
        {
          
            return res.status(500).send({
                msg: "unable to get stats"
            })
        }
}
export default { createApplication, getApplication, getSingleApplication, updateAppliction, deletApplication ,getApplicationStats}