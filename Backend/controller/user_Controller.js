import mongoose from "mongoose"
import UserRegModel from "../model/User_Model.js"


export async function userRegistration(request, response){
    const userRegObject = request.body

    const {name, email, password, confirmPassword} = userRegObject

    try{
        const userRegDoc = new UserRegModel({name, email, password, confirmPassword})
        await userRegDoc.save()

        console.log("Contact added");

      response.json({ "message": "Register successfully" })

    }
    catch(err){
        console.log(err);
        
    }
}
