import express from 'express'
import { userRegistration } from '../controller/user_Controller.js'

const userRouter = express.Router()


userRouter.post("/register", userRegistration)

export default userRouter