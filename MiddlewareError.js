import express from "express";
const app = express();
const port = 3000;

app.use(express.json())

//normal route
app.get("/",(req,res)=>{
    res.send("Hello Middleware Error")
})

// //error
// function demo(req,res,next,err){
//     const data=new Error("something went wrong")
//     return res.json(msg:"error",data)
// }
app.get('/error',(req,res,next)=>{
    const error=new Error("something went wrong")
    next(error)
})

app.use((err,req,res,next)=>{
    console.log(err.message);
    res.status(500).send("internal server error")
    
})

app.get('/profile',(req,res)=>{
    res.send("Profile is fetched")
})



app.listen(port,(req,res)=>{
    console.log(`Server is running in ${port}`);
})