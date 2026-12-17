import express from'express';
const app=express()
const port=3000;

let studentData=[
    {
        id:101,name:"abc",age:25
    },
     {
        id:102,name:"xyz",age:30
    },
     {
        id:103,name:"pqr",age:40
    }
]

app.get('/students',(req,res)=>{
    res.json(studentData)
})

app.get('/student/:id',(req,res)=>{
    const name=Number(req.params.id);

    const result=studentData.find(u => u.id===name);
    if(!result){
        return res.status(400).json({msg:"data not found"})
    }
    res.json(result)
})

app.get('/search',(req,res)=>{
    const name=req.query.name;

    const result=studentData.filter(u=>u.name.toLowerCase().includes(name.toLowerCase()))
    res.json(result)
})

app.listen(port,()=>{
    console.log(`server is running on ${port}`);
    
})