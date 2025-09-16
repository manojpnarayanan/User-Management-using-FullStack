import mongoose from "mongoose"



const ConnectDb=async ()=>{
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/user-management")
    console.log("Connected to MongoDb");
    }catch(err){
        console.log("Mongo Db Connection Error",err)
    }
   
}

export default ConnectDb