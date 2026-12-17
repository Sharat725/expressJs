import express from 'express';
const app=express();
const port=3000;

function middleware(req,res,next){
    console.log("middleware");
    next()
    
}

app.use(middleware)

app.get('/',(req,res)=>{
    res.send("fetched the data")
})

app.listen(port,()=>{
    console.log(`server is running in ${port}`);
    
})