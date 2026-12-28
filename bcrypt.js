import express from "express";
import bcrypt from 'bcrypt'

const app=express();

async function password(){

    const password ="right123"
    const data=await bcrypt.hash(password,16);
    console.log("normal password", password);
    console.log("bcrpted password",data);

    // const compare=await bcrypt.compare(password,data);//true
      const compare=await bcrypt.compare("wrong123",data);//false
    console.log(compare);
}
password();