import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    Name:({type:String, required:true}),
    Email:({type:String, required:true}),
    Password:({type:String, required:true}),
    Phone:({type:Number, required:true}),
    createdAt:({type:Date, default:Date.now()})
})

export const UserDb = mongoose.model('user', userSchema)