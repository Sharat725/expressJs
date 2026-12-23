import express from "express";
const app = express();
const port = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("MiddleWare");
});

app.get("/student/:id", (req, res, next) => {
  const id = Number(req.params.id);
  if (id !== 101) {
    const error = new Error("User not Found");
    error.status = 404;
    return next(error);
  } else {
    res.status(200).json({
      msg: "user found",
      data: {
        id: 101,
        sucess: true,
        name: "abc",
        place: "hubli",
      },
    });
  }
});
app.use((err, req, res, next) => {
  console.log(err.message);
  res
    .status(err.status || 500)
    .json({ success: false, status: err.status || 500, msg: err.message });
});

app.listen(port, () => {
  console.log(`Server is running in ${port}`);
});