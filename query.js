import express from "express";
const app = express();
const port = 3000;

app.get("/student", (req, res) => {
  const data = req.query.data;
  console.log(req.query);
  res.send(`data is ${data}`)
})

  app.get('/categories',(req,res)=>{
    const { name, age, category } = req.query;
    res.json({
        name,
       age,
      category
    })
  })
  


app.listen(port, () => {
  console.log(`Server running in port - ${port}`);
});