import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const app = express();
const port = 3000;

const secretKey = process.env.JWT_SECRET;

if (!secretKey) {
    throw new Error('JWT_SECRET environment variable is required');
}

app.use(express.json());

let users = [];

// REGISTER API
app.post('/register', async (req, res) => {

    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            msg: "Please fill all the fields"
        });
    }

    const existEmail = users.find(p => p.email === email);

    if (existEmail) {
        return res.status(400).json({
            msg: "Email already exists"
        });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const newuser = {
        id: users.length + 1,
        name: name,
        email: email,
        password: hashPassword,
        role: "users"
    };

    users.push(newuser);

    return res.status(201).json({
        msg: "User registered successfully"
    });
});


// LOGIN API
app.post('/login', async (req, res) => {

    const { email, password } = req.body;

    const userData = users.find(p => p.email === email);

    if (!userData) {
        return res.status(401).json({
            msg: "Invalid email and password"
        });
    }

    const compare = await bcrypt.compare(
        password,
        userData.password
    );

    if (!compare) {
        return res.status(401).json({
            msg: "Invalid email and password"
        });
    }

    const token = jwt.sign(
        {
            id: userData.id,
            email: userData.email,
            role: userData.role
        },
        secretKey,
        {
            expiresIn: "5m"
        }
    );

    return res.status(200).json({
        msg: "Login successful",
        token: token
    });

});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});