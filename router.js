import express from 'express'
const router = express.Router();

router.get('/student',(req,res)=>{
    res.send("student data")
})

router.get('/trainer',(req,res)=>{
    res.send("trainer route")
})

router.get('/hr',(req,res)=>{
    res.send("hr data")
})

export default router;

//module.exports=router