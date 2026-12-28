import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
const app= express();
app.use(express.json());
const port =3000;

let user=[];

 app.post('/register',async (req,res)=>{
     const { name ,password,email}=req.body;

     if(!name||!password||!email){
        return res.status(400).json({msg:"plz fill the fields"})
     }

     const existEmail=user.find(p=>p.email===email);
     if(existEmail){
        return res.status(400).json({msg:"email is alread existed"})
     }

     const hashpassword=await bcrypt.hash(password,10);
     const newuser={
        id:user.length+1,
        name,
        email,
        password:hashpassword,
        role:user
     }
     user.push(newuser)
     return res.status(200).json({msg:"user is registered succesfully"})

})