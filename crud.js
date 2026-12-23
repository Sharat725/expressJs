import express from "express";
const app = express();
const port = 3000;
app.use(express.json())

let db = [
  {
    id: 1,
    name: "Dinakar",
    place:"Bangalore"
  },
  {
    id: 2,
    name: "Joshi",
    place:"mysore"
  },
];

app.get("/students", (req, res) => {
    res.json({msg:"fetched successfully",data:db})
});

app.post("/students",(req,res)=>{
    const {name,place} = req.body;
    const data ={
        id:db.length+1,
        name:name,
        place:place
    }
    db.push(data)
    res.status(201).json({msg:"added successfully",data})
})

app.get('/student/:id',(req,res)=>{
  const result=db.find(p=> {
    return p.id==req.params.id})
  if(!result){
    res.status(404).json({msg:"item not found"})
  }
  res.status(200).json({msg:"fetched",data:result})
})

app.put('/student/:id',(req,res)=>{
  const {name,place}=req.body;
  const result=db.find(p=>p.id===Number(req.params.id))
  if(!result){
    return res.status(404).json({msg:"item not found"})
  }

  result.name=req.body.name
  result.place=req.body.place
   res.status(200).json({msg:"Updated successfully",data:result})
})

app.delete('/student/:id',(req,res)=>{
  const result=db.findIndex(p=>p.id===Number(req.params.id));
  if(result==-1){
    return res.status(404).json({msg:"item not found"})
  }
  const data=db.splice(result,1);
  res.status(200).json({msg:"daleted successfully",data:result})
})

app.listen(port, (req, res) => {
  console.log(`Server is running in ${port}`);
});