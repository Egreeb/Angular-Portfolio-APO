import { ProjectsDb } from "../Models/Project.js"


// GET ALL PROJECTS
export const getAllProjects = async(req,res)=>{
    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 3
    const skip = (page - 1) * limit;
    
    const totalDocument = await ProjectsDb.countDocuments()
    const totalPage = Math.ceil(totalDocument/limit)
    let projects = await ProjectsDb.find().skip(skip).limit(limit)
    
    if(projects.length == 0) return res.json({msg:'No Projects Found', success:false})
        res.json({msg:'All Projects Fetched', success:true, projects, page, limit,totalDocument,totalPage})
}

// ADD PROJECTS
export const addProject = async(req,res)=>{
    const {projectTitle,category,slug,projectImg,projectUrl,projectShortDesc,projectLongDesc} = req.body
    if (projectTitle == "" || category == "" || slug == "" || projectImg == "" || projectUrl == "" || projectShortDesc == "" || projectLongDesc == "") return res.json({msg:'Feilds Can Not be Left Emtpy', success:false})    
        let projects = await ProjectsDb.findOne({projectTitle})      
    if(projects)  return res.json({msg: `${projectTitle} Already Exist Please add another Project`, success:false})    
        projects = await ProjectsDb.create({projectTitle,category,slug,projectImg,projectUrl,projectShortDesc,projectLongDesc})
    res.json({msg:`${projectTitle} Project Added Successfully`, success:true})
}

// GET PROJECT BY ID
export const getProjectByid = async(req,res)=>{
    const id = req.params.id
    let projects = await ProjectsDb.findById(id)
    if(!projects) return res.json({msg:"No Projects Slug/id Matched", success:false})
        res.json({msg:"Id/Slug Match Successfully", success:true, projects})
}


// UPDATE PROJECT

export const updateProject = async(req,res)=>{
    const id = req.params.id
    const {projectTitle,category,projectImg,projectUrl,slug,projectShortDesc,projectLongDesc} = req.body
    if (projectTitle == "" || slug == "" || category == "" || projectImg == "" || projectUrl == "" || projectShortDesc == "" || projectLongDesc == "") return res.json({msg:'Feilds Can Not be Left Emtpy', success:false})
        let projects = await ProjectsDb.findByIdAndUpdate(
    id,
    {
       projectTitle,category,slug,projectImg,projectUrl,projectShortDesc,projectLongDesc 
    },
    {new:true}
        )
     if(!projects) return res.json({msg:"No Projects Exist with this Id", success:false})
        res.json({msg:"Project Updated Successfully", success:true,})
}

// DELETE PROJECT
export const deleteProject = async(req,res)=>{
    const id = req.params.id
    let projects = await ProjectsDb.findByIdAndDelete(id)
    if(!projects) return res.json({msg:"No Projects Slug/id Matched", success:false})
        res.json({msg:"Id/Slug Deleted Successfully", success:true})
}
