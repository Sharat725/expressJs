import express from 'express'
const app=express();
const port=3000;

app.use(function demo(req,res,next){
    console.log(req.url);
    console.log(req.method);
    next()
})

app.get('/',(req,res)=>{
    res.send("home")
})

app.get('/user',(req,res)=>{
    res.send("user")
})

app.get('/report',(req,res)=>{
    res.send("report")
})

app.listen(port,(req,res)=>{
    console.log(`server is running in ${port}`);
})