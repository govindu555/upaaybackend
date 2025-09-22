const express=require("express")
const mongoose=require("mongoose")
const cors=require("cors")
const dotenv=require("dotenv")

dotenv.config()

const PORT= process.env.PORT || 4001

const app=express()

app.use(cors())

app.use(express.json())

mongoose.connect(process.env.mongo_url)
.then(()=>{
    console.log("mongodb is connecting...")
})

const userSchema=mongoose.Schema({
    title:String,
    description:String,
    priority:String
})

const usermodel=new mongoose.model("userdata",userSchema)

app.post("/userdata",async(req,res)=>{
    const data=new usermodel(req.body)
    await data.save()
    res.json()
})

app.get("/getuserdata",async(req,res)=>{
    const data=await usermodel.find()
    res.json(data)
})

app.delete("/deletedata/:id",async(req,res)=>{
     await usermodel.findByIdAndDelete(req.params.id)
     const data= await usermodel.find()
     res.json(data) 
})


const progressmodel=new mongoose.model("progres",userSchema)

app.post("/progressdata",async(req,res)=>{
    const data= new progressmodel(req.body)
    await data.save()
    const data2=await progressmodel.find()
    res.json(data2)
})

app.get("/getprogress",async(req,res)=>{
    const data=await progressmodel.find()
    res.json(data)
})

app.delete("/deleteprogress/:id",async(req,res)=>{
     await progressmodel.findByIdAndDelete(req.params.id)
     const data=await progressmodel.find()
     res.json(data)
})

const datadone=new mongoose.model("complete",userSchema)

app.get("/getdonedata",async(req,res)=>{
    const data= datadone.find()
    res.json(data)
})

app.post("/donedata",async(req,res)=>{
    const data=new datadone(req.body)
    await data.save()
    const d=await datadone.find()
    res.json(d)
})


app.listen(PORT,()=>{
   console.log("Server is running...")
})