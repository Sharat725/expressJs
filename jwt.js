import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const app = express();

app.use(express.json());

const secret_key = "mysecretkey";
const expiresIn = "1h";

let user = [];

//get
// app.get("/get", (req, res) => {
//   res.json({ msg: "fetched successfully", data: user });
// });

// REGISTER
app.post("/register", async (req, res) => {
  const { name, password, email } = req.body;

  if (!name || !password || !email) {
    return res.status(400).json({ msg: "Please fill the field" });
  }

  const existsEmail = user.find((p) => p.email === email);

  if (existsEmail) {
    return res.status(400).json({ msg: "Email already exists" });
  }

  const hashPassword = await bcrypt.hash(password, 10);

  const newuser = {
    id: user.length + 1,
    name,
    email,
    password: hashPassword,
    role: "admin",
  };

  user.push(newuser);

  return res.status(200).json({
    msg: "User registered successfully",
  });
});

// LOGIN
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const userData = user.find((p) => p.email === email);

  if (!userData) {
    return res.status(401).json({
      msg: "Invalid Email and Password",
    });
  }

  const isMatch = await bcrypt.compare(password, userData.password);

  if (!isMatch) {
    return res.status(401).json({
      msg: "Invalid password",
    });
  }

  const token = jwt.sign(
    {
      id: userData.id,
      email: userData.email,
      role: userData.role,
    },
    secret_key,
    {
      expiresIn: expiresIn,
    },
  );

  return res.status(200).json({
    msg: "Login successful",
    token: token,
  });
});

// AUTH MIDDLEWARE
const authMiddleware = (req, res, next) => {
  try {
    const headerauth = req.headers.authorization;

    if (!headerauth || !headerauth.startsWith("Bearer ")) {
      return res.status(401).json({ msg: "token is missing" });
    }

    const authHeader = headerauth.split(" ")[1];

    if (!authHeader) {
      return res.status(401).json({ msg: "invalid token" });
    }

    const token = jwt.verify(authHeader, secret_key);

    if (!token) {
      return res.status(401).json({ msg: "token should match" });
    }

    req.user = token;

    next();
  } catch (err) {
    return res.status(401).json({ msg: "token expired" });
  }
};
const adminMiddleware = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ msg: "forbidden" });
  }

  next();
};

app.get("/profile", authMiddleware, (req, res) => {
  res.status(200).json({
    msg: "Profile fetched successfully",
    data: req.user,
  });
});

app.get("/admin", authMiddleware, adminMiddleware, (req, res) => {
  res.status(200).json({
    msg: "admin accessed successfully",
    data: req.user,
  });
});



// SERVER
app.listen(3000, () => {
  console.log("Server running on port 3000");
});