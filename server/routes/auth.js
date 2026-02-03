import express from 'express'
import { Admin } from '../models/Admin.js';
import { Student } from '../models/Student.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt'
const router = express.Router();

router.post('/login', async (req, res) => {
    try{
    const {username, password, role} = req.body;
    if(role === 'admin') {
        const admin = await Admin.findOne({username})
        if(!admin) {
            return res.json({message: "admin not registered"})
        }
        const validPassword = await bcrypt.compare(password, admin.password)
        if(!validPassword) {
            return res.json({message: "wrong password"})
        }
        //Generate a token when all correct
        const token = jwt.sign({username: admin.username, role: 'admin'}, process.env.Admin_Key)
        //Store inside cookie
        res.cookie('token', token, {httpOnly: true, secure: true})
        return res.json({login:true, role: 'admin', sucess: true})
    } else if(role === 'student') {
        const student = await Student.findOne({username})
        if(!student) {
            return res.json({message: "student not registered"})
        }
        const validPassword = await bcrypt.compare(password, student.password)
        if(!validPassword) {
            return res.json({message: "wrong password"})
        }
        const token = jwt.sign({username: student.username, role: 'student'}, process.env.Student_Key)
        res.cookie('token', token, {httpOnly: true, secure: true})
        return res.json({login:true, role: 'student'})
    } else {

    }
    } catch(er) {
        res.json(er)
    }
})



router.post("/register", async (req, res) => {
  try {
    const { fullName, username, password, role } = req.body;

    if (!username || !password || !role) {
      return res.status(400).json({ success: false, message: "Missing fields" });
    }

    // IMPORTANT: do NOT allow anyone to register as admin from the client (security)
    // If you really want admin signup, handle it manually or require an admin key.
    if (role === "admin") {
      return res
        .status(403)
        .json({ success: false, message: "Admin registration is disabled." });
    }

    // check if username exists in either collection
    const adminExists = await Admin.findOne({ username });
    const studentExists = await Student.findOne({ username });
    if (adminExists || studentExists) {
      return res
        .status(409)
        .json({ success: false, message: "Username already exists." });
    }

    const hashed = await bcrypt.hash(password, 10);

    const newStudent = new Student({
      fullName,     // only if your Student schema has it
      username,
      password: hashed,
    });

    await newStudent.save();

    return res.status(201).json({ success: true, message: "Registered!" });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
});



// Checks if the user is an admin based on the token.
const verifyAdmin = (req, res, next) => {
    const token = req.cookies.token;
    if(!token) {
        return res.json({message : "Invalid Admin"})
    } else {
        jwt.verify(token, process.env.Admin_Key, (err, decoded) => {
            if(err) {
                return res.json({message: "Invalid token"})
            } else {
                req.username = decoded.username;
                req.role = decoded.role;
                next()
            }
        })
    }
}

//Checks if the user is authenticated as
// either an admin or a student.
const verifyUser = (req, res, next) => {
    const token = req.cookies.token;
    if(!token) {
        return res.json({message : "Invalid User"})
    } else {
        jwt.verify(token, process.env.Admin_Key, (err, decoded) => {
            if(err) {
                jwt.verify(token, process.env.Student_Key, (err, decoded) => {
                    if(err) {
                        return res.json({message: "Invalid token"})
                    } else {
                        req.username = decoded.username;
                        req.role = decoded.role;
                        next()
                    }
                })
            } else {
                req.username = decoded.username;
                req.role = decoded.role;
                next()
            }
        })
    }
}

router.get('/verify',verifyUser, (req, res) => {
    return res.json({login: true, role: req.role})
})

router.get('/logout', (req, res) => {
    res.clearCookie('token')
    return res.json({logout : true})
})

export { router as AdminRouter, verifyAdmin, verifyUser };
