import express from 'express'
import bcrypt from 'bcrypt'//hashpassword
import { Admin } from './models/Admin.js'
import './db.js'

//create account for admin
async function AdminAccount() {
try {
    const adminCount = await Admin.countDocuments()
    if(adminCount === 0) {//check if no admin acount exists
        const hashPassword = await bcrypt.hash('admin', 10)//secure
        const newAmdin = new Admin({
            username: 'admin',
            password: hashPassword
        })
        await newAmdin.save() //save to database
        console.log("account created")
    } else {
        console.log("account already existed")
    }
} catch(err) {
    console.log("error")
}
}

AdminAccount()
