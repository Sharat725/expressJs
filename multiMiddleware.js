import express from 'express';
const app=express();
const port=3000;

function login(res,req,next){
    console.log("login is successful");
    next()
    
}

function home(res,req,next){
    console.log("home page is successful");
    next()
    
}

app.use(login,home)

app.get('/admin',()=>{
    console.log("fetched");
})

app.listen(port)