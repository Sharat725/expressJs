import express from 'express'
const app=express();
const port=3000;

let student=[
    {
        id:1,name:"Sharat",place:"KD"
    },

    {
         id:2,name:"Sanat",place:"PA"
    }
]

app.get('/student/:id/:name',(req,res)=>{
    const id=req.params.id;
    const name=req.params.name;
    console.log(req.params);
    console.log(id);
    
    res.send(`the requested id is ${id} and requested name is ${name}`)

    res.json({
        id:id,
        name:name
    })
    
})

app.get('/student',(res,req)=>{
    res.send()
})


app.listen(port,()=>{
    console.log(`server is running on ${port}`);
    
})