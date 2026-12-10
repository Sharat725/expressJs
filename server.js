import express from 'express'
const app = express()

app.get("/",(req,res)=>{
    res.send("Hello Welcome to Express js")
})  

app.get("/home",(req,res)=>{
    res.send("Hello Welcome to home Page")
}) 

app.get("/about",(req,res)=>{
    res.send("Hello Welcome to About Page")
}) 

const msg = {
    id:1,
    name:"dinakar"
}

app.get("/jsondata",(req,res)=>{
    res.json(msg)
}) 



app.listen(4000)