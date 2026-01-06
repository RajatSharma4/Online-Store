import express from 'express'
import cors from "cors"
import { dbConnect } from "./database/dbInfo.js";
import userRouter from './router/user_Router.js';


const serverApp = express()

const PORT = 4000

//database connection function calling here
dbConnect()

serverApp.use(cors()) //for communicating with front end (React)
serverApp.use(express.json())
serverApp.use(express.static("public")) //to tell the server that all docs

serverApp.use("/user", userRouter)



serverApp.listen(PORT, ()=>{
    console.log(`server on http://localhost:${PORT}`);
    
})