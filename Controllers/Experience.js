import { experienceDb } from "../Models/Experience.js"


// GET ALL EXPERIENCE
export const getAllExperience = async(req,res)=>{
        let exp = await experienceDb.find()
    if(exp.length == 0) return res.json({msg:'No Experience Found', success:false})
        res.json({msg:'All Experience Fetched', success:true, exp})
}


// ADD PROJECTS
export const addExp = async(req,res)=>{
    const {companyName,companyLogo,startDate,endDate,position,description,location} = req.body
    if (companyName == "" || companyLogo == "" || startDate == "" || position == "" || description == "" || location == "") return res.json({msg:'Feilds Can Not be Left Emtpy', success:false})    
        let exp = await experienceDb.findOne({companyName})      
    if(exp)  return res.json({msg: `${companyName} Already Exist Please add another Experience`, success:false})    
        exp = await experienceDb.create({companyName,companyLogo,startDate,endDate,position,description,location})
    res.json({msg:`${companyName} Experience Added Successfully`, success:true})
}



// GET EXPERIENCE BY ID
export const getExpByid = async(req,res)=>{
    const id = req.params.id
    let exp = await experienceDb.findById(id)
    if(!exp) return res.json({msg:"No Experience Slug/id Matched", success:false})
        res.json({msg:"Id/Slug Match Successfully", success:true, exp})
}

// // UPDATE EXPERIENCE
export const updateExp = async(req,res)=>{
    const id = req.params.id
    const {companyName,companyLogo,startDate,endDate,position,description,location} = req.body
    if (companyName == "" || companyLogo == "" || startDate == "" || position == "" || description == "" || location == "") return res.json({msg:'Feilds Can Not be Left Emtpy', success:false})
        let exp = await experienceDb.findByIdAndUpdate(
    id,
    {
       companyName,companyLogo,startDate,endDate,position,description,location
    },
    {new:true}
        )
     if(!exp) return res.json({msg:"No Experience Exist with this Id", success:false})
        res.json({msg:"Experience Updated Successfully", success:true,})
}

// DELETE EXPERIENCE
export const deleteExp = async(req,res)=>{
    const id = req.params.id
    let exp = await experienceDb.findByIdAndDelete(id)
    if(!exp) return res.json({msg:"No Experience Slug/id Matched", success:false})
        res.json({msg:"Id/Slug Deleted Successfully", success:true})
}
