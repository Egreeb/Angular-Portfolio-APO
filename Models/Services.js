import mongoose from "mongoose";

const ServiceShchema = new mongoose.Schema({
    title:{type:String, require:true},
    slug:{type:String, require:true},
    description:{type:String, require:true},
    lognDesc:{type:String, require:true},
    icon:{type:String, require:true},
    isActive:{type:Boolean, default:true},
    createdAt:{type:Date, default:Date.now()}
})


export const ServicesDb = mongoose.model('service', ServiceShchema)
