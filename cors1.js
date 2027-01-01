import express from 'express';
import cors from 'cors';
const app = express();
const port = 3000;

app.use(cors(['http://localhost:5173']));

app.get('/user', (req, res) => {
  res.json({
    id: 1,
    name: "kiran",
    role: "developer",
    place: "mysore"
  });
});

app.listen(port,()=>{
    console.log(`Server is running in ${port}`);

})