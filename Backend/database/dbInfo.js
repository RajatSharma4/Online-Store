import mongoose from 'mongoose'

const DBURL = `mongodb+srv://rajatsharma123:Rajat%40123@onlinestore.cdif4zc.mongodb.net/onlinestore?retryWrites=true&w=majority`

export const dbConnect = async()=>{
    try{
     const connection = await mongoose.connect(DBURL)
     console.log(`database connection establish successfully`);
     
    }
    catch(err){
        console.log(err);
        
    }
}



