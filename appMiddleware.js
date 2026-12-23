import express from 'express';
const app = express();
const port = 3000;

function checkage(req,res,next){
    let age=19;
    if(age>=18){
        console.log("accessable");
        next()
    }
    else{
        console.log("not allowed");
        
    }
}

app.get('/student',(req,res)=>{
    res.send("allow for exam")
})

app.get('/result',(req,res)=>{
    res.send("announce the result")
})

app.listen(port)
