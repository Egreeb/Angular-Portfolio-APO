import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
    projectTitle:{type:String, require:true},
    category:{type:String, require:true},
    slug:{type:String, require:true},
    projectImg:{type:String, require:true},
    projectUrl:{type:String, require:true},
    projectShortDesc:{type:String, require:true},
    projectLongDesc:{type:String, require:true},
    isActive:{type:Boolean, default:true},
    createdAt:{type:Date, default:Date.now()}
})

export const ProjectsDb = mongoose.model('projects', projectSchema)