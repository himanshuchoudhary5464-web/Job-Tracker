import mongoose from "mongoose";

const applicationSchema=mongoose.Schema({
    
    company:{type:String,require:true,trim:true},
    role:{type:String,require:true,trim:true},
    type:{type:String,
        enum:["Job","Internship"],
        default:"Job"
    },
    status:{type:String,require:true,
        enum:["Applied","OA","Interview","Offer","Rejected"],
        default:"Applied"
    },
    location:{type:String,default:"remote"},
    salary:{type:String},
    joblink:{type:String},
    notes:{type:String},
    appliedDate:{type:Date,default:Date.now},
    createdBy:{type:mongoose.Types.ObjectId,
        ref:"user",
        require:true
    },
},
{timestamps:true})

const applicationMOdel=mongoose.model('application',applicationSchema)
export default applicationMOdel