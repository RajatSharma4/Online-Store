import mongoose from "mongoose";

const UserRegSchema = new mongoose.Schema({

    name: { type: String, required: true, length:50 },
    email: { type: String, required: true, unique:true },
    password: {type: String, required:true, length:45},
    confirmPassword :  {type: String, required:true, length:45}
   
})

const UserRegModel = mongoose.model("userReg", UserRegSchema)
export default UserRegModel