import mongoose from "mongoose";

const experienceSchema = new mongoose.Schema({
    companyName:{type:String, required:true},
    companyLogo:{type:String, required:true},
    startDate:{type:Date, required:true},
    endDate:{type:Date, default:null},
    position:{type:String, required:true},
    description:{type:String, required:true},
    location:{type:String, required:true},
    isCurent:{type:Boolean, default:false},
    createdAt:{type:Date, default:Date.now()}
})

export const experienceDb = mongoose.model('experience', experienceSchema)