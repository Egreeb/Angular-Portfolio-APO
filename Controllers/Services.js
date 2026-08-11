import { ServicesDb } from "../Models/Services.js"

// ADD SERVICES
export const addService = async(req,res) =>{
    const {title,slug,description,lognDesc,icon} = req.body
    if(title == "" || slug == "" || description == "" || lognDesc == "" || icon == "") return res.json({msg:'Feilds Can Not be Left Emtpy', success:false})    
    let service = await ServicesDb.findOne({title})
    if(service) return res.json({msg: `${title} Already Exist Please add another serivce`, success:false})    
        service = await ServicesDb.create({title,slug,description,lognDesc,icon})
    res.json({msg:`${title} Service Added Successfully`, success:true})
}

// GET ALL SERVICES
export const getallService = async(req,res)=>{
    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 3

    const skip = (page - 1) * limit;

    // let ser = await ServicesDb.find().skip(skip).limit(limit)
    // console.log(limit)


    let services = await ServicesDb.find().skip(skip).limit(limit);
    const totalDocs = await ServicesDb.countDocuments()
    const TotalPages = Math.ceil(totalDocs/limit)
    if(services.length == 0) return res.json({msg:'No services Found', success:false})
        res.json({msg:'All Services Fetched', success:true, services, page,limit,totalDocs,TotalPages})
}

// getSpecificService by id for public pages
export const getSpecifSeverice = async(req,res)=>{
    const id = req.params.id
    let services = await ServicesDb.findById(id)
    if(!services) return res.json({msg:"No Service Slug/id Matched", success:false})
        res.json({msg:"Id/Slug Match Successfully", success:true, services})
}

// UPDATE BY ID
export const updateByid = async(req,res)=>{
    const id = req.params.id
    const {title,slug,description,lognDesc,icon} = req.body
    let services = await ServicesDb.findByIdAndUpdate(
        id,
        {
            title,slug,description,lognDesc,icon
        },
        {new:true}
    )
    if(!services) return res.json({msg:"No Sevice Exist", success:false})
        res.json({msg:"Updated Successfully", success:true,})
}
// DELETE BY ID

export const deleteById = async(req,res)=>{
    const id = req.params.id
    let services = await ServicesDb.findByIdAndDelete(id)
    if(!services) return res.json({msg:"No Sevice Exist", success:false})
        res.json({msg:"Deleted Successfully", success:true,})
}