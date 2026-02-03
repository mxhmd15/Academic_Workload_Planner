//connection with database
import mongoose from "mongoose";
import dotenv from 'dotenv'
dotenv.config() //load variable fron .env to process.env

const Connection = async () => { //async to wait for connection
    try {
        mongoose.connect(process.env.URL)
        console.log("Connected")
    } catch(err) {
        console.log("Error: " + err)
    }
}

Connection()