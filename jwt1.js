import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const app = express();
const port = 3000;

app.use(express.json());

const secret_key = "mysecretkey";
const expiresIn = "1h";

let user = [];
let admin = [];

const blacklistedvariable = [];

// USER REGISTER
app.post("/register", async (req, res) => {
  try {
    const { name, password, email } = req.body;

    if (!name || !password || !email) {
      return res.status(400).json({
        msg: "Please fill the field",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        msg: "Password must be at least 8 characters",
      });
    }

    const emailData = email.trim().toLowerCase();

    const existsEmail = [...user, ...admin].find((p) => p.email === emailData);

    if (existsEmail) {
      return res.status(409).json({
        msg: "Email already exists",
      });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const newuser = {
      id: user.length + 1,
      name: name.trim(),
      email: emailData,
      password: hashPassword,
      role: "user",
    };

    user.push(newuser);

    return res.status(201).json({
      msg: "User registered successfully",
    });
  } catch (err) {
    return res.status(500).json({
      msg: "Something went wrong",
    });
  }
});

// ADMIN REGISTER
app.post("/admin/register", async (req, res) => {
  try {
    const { name, password, email } = req.body;

    if (!name || !password || !email) {
      return res.status(400).json({
        msg: "Please fill the field",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        msg: "Password must be at least 8 characters",
      });
    }

    const emailData = email.trim().toLowerCase();

    const existsEmail = [...user, ...admin].find((p) => p.email === emailData);

    if (existsEmail) {
      return res.status(409).json({
        msg: "Email already exists",
      });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const newadmin = {
      id: admin.length + 1,
      name: name.trim(),
      email: emailData,
      password: hashPassword,
      role: "admin",
    };

    admin.push(newadmin);

    return res.status(201).json({
      msg: "Admin registered successfully",
    });
  } catch (err) {
    return res.status(500).json({
      msg: "Something went wrong",
    });
  }
});

// USER LOGIN
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        msg: "Please fill the field",
      });
    }

    const emailData = email.trim().toLowerCase();

    const userData = user.find((p) => p.email === emailData);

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
      role: userData.role,
      token: token,
    });
  } catch (err) {
    return res.status(500).json({
      msg: "Login failed",
    });
  }
});

// ADMIN LOGIN
app.post("/admin/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        msg: "Please fill the field",
      });
    }

    const emailData = email.trim().toLowerCase();

    const adminData = admin.find((p) => p.email === emailData);

    if (!adminData) {
      return res.status(401).json({
        msg: "Invalid Email and Password",
      });
    }

    const isMatch = await bcrypt.compare(password, adminData.password);

    if (!isMatch) {
      return res.status(401).json({
        msg: "Invalid password",
      });
    }

    const token = jwt.sign(
      {
        id: adminData.id,
        email: adminData.email,
        role: adminData.role,
      },
      secret_key,
      {
        expiresIn: expiresIn,
      },
    );

    return res.status(200).json({
      msg: "Admin login successful",
      role: adminData.role,
      token: token,
    });
  } catch (err) {
    return res.status(500).json({
      msg: "Admin login failed",
    });
  }
});

// AUTH MIDDLEWARE
const authMiddleware = (req, res, next) => {
  try {
    const headerauth = req.headers.authorization;

    if (!headerauth || !headerauth.startsWith("Bearer ")) {
      return res.status(401).json({
        msg: "Token is missing",
      });
    }

    const authHeader = headerauth.split(" ")[1];

    if (!authHeader || blacklistedvariable.includes(authHeader)) {
      return res.status(401).json({
        msg: "Please login again",
      });
    }

    const decoded = jwt.verify(authHeader, secret_key);

    req.user = decoded;

    next();
  } catch (err) {
    return res.status(401).json({
      msg: "Invalid or expired token",
    });
  }
};

// ADMIN MIDDLEWARE
const adminMiddleware = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({
      msg: "Forbidden",
    });
  }

  next();
};

// USER MIDDLEWARE
const userMiddleware = (req, res, next) => {
  if (req.user.role !== "user") {
    return res.status(403).json({
      msg: "Forbidden",
    });
  }

  next();
};

// DASHBOARD
app.get("/dashboard", authMiddleware, (req, res) => {
  res.status(200).json({
    msg: "Welcome to dashboard",
    data: req.user,
  });
});

// PROFILE
app.get("/profile", authMiddleware, (req, res) => {
  let userData;

  if (req.user.role === "admin") {
    userData = admin.find((p) => p.id === req.user.id);
  } else {
    userData = user.find((p) => p.id === req.user.id);
  }

  if (!userData) {
    return res.status(404).json({
      msg: "User not found",
    });
  }

  res.status(200).json({
    msg: "Profile fetched successfully",
    data: {
      id: userData.id,
      name: userData.name,
      email: userData.email,
      role: userData.role,
    },
  });
});

// ADMIN ROUTE
app.get("/admin", authMiddleware, adminMiddleware, (req, res) => {
  res.status(200).json({
    msg: "Admin accessed successfully",
    data: req.user,
  });
});

// USER ROUTE
app.get("/user", authMiddleware, userMiddleware, (req, res) => {
  res.status(200).json({
    msg: "User accessed successfully",
    data: req.user,
  });
});

// LOGOUT
app.post("/logout", authMiddleware, (req, res) => {
  const token = req.headers.authorization.split(" ")[1];

  blacklistedvariable.push(token);

  res.status(200).json({
    msg: "Logout successful",
  });
});

// SERVER
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});