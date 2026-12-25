import e from "express";
import mongoose from "mongoose";

const userSchema=mongoose.Schema({
    
    username:{type:String,required:true,trim:true},
    email:{type:String,unique:true,required:true,lowercase:true},

    password:{type:String,minlen:[6, "Username must be at least 3 characters"]}
})

const userModel=mongoose.model('user',userSchema)

export default userModel