
import { UserDb } from '../Models/User.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

export const Register = async(req,res)=>{
    const {Name,Email,Password,Phone} = req.body
    if (Name == "" || Email == "" || Password == "" || Phone == "" ) return res.json({msg:"Fields Can Not Be Left Empty", success:false})
    let user = await UserDb.findOne({Email})
    if(user) return res.json({msg:"User Already Exist"})
    let becrypedPass = await bcrypt.hash(Password,10)
    user = await UserDb.create({Name,Email,Password:becrypedPass,Phone})
    res.json({msg:'User Registered Successfully', success:true, user:user})
}

export const Login = async(req,res)=>{
    const {Email,Password} = req.body
    if(Email == "" || Password == "") res.json({msg:"Fields Can Not Be Left Empty", success:false})
        let user = await UserDb.findOne({Email})
    if(!user) return res.json({msg:"User Not Exist", success:false})
        let validatePass = await bcrypt.compare(Password, user.Password)
    if(!validatePass) return res.json({msg:"Password Does Not Match", success:false})
        const token =  jwt.sign({userId:user._id}, process.env.JWT, {expiresIn:'1d'})
        res.json({msg:`Welcome Mr ${user.Name}`, success:true, token})

}