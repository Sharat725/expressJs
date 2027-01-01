import express from 'express'
import cors from 'cors'
const app=express();
const port =3000;

app.use(cors())
app.get('/product/:id',(req,res)=>{

    const {id}=req.params;
    res.json({msg:`id is ${id}`})

console.log();

});

app.listen(port,()=>{
    console.log(`server is running in ${port}`);
}); cors.js