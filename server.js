import express from 'express'
import mongoose from 'mongoose'
import { Register } from './Controllers/User.js'
import ServiceRouter from './Routes/Services.js'
import ProjectRouter from './Routes/Projects.js'
import ExperienceRouter from './Routes/Experience.js'
import userRouter from './Routes/User.js'
import { config } from 'dotenv'
import cors from 'cors'

config({path:'.env'})
const app = express()
const port = process.env.PORT
// app.use(express.urlencoded({extended:true}))
// .env setup
console.log('PORT exists:', !!process.env.PORT);

app.use(cors());
app.use(express.json())
mongoose.connect(
    process.env.MONGO_URI,
    {
        dbName:'custom_portfolio'
    }    
).then(()=>console.log('Mongodb Connected Successfully')).catch((err)=>console.log(err))

// MAKING API ENDPOINTS
app.get('/', (req,res)=>{
    res.json({
        message:'This is homepage Please type ../api',
        success:true,
    })
})

app.use('/api/user', userRouter)
app.use('/api/services', ServiceRouter)
app.use('/api/projects', ProjectRouter)
app.use('/api/experience', ExperienceRouter)


app.listen(port, ()=> console.log(`Server is runnning on port ${port}`))