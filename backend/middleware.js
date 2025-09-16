import jwt from "jsonwebtoken"
import User from "./model/user.js";


export const verifyToken=(req,res,next)=>{
    const authHeader=req.headers.authorization;

    console.log("Headers:", req.headers);


    if(!authHeader || !authHeader.startsWith("Bearer")){
        return res.status(401).json({message:"No token Provided"})
    }
    const token=authHeader.split(" ")[1];
    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        req.user=decoded
        console.log("Decoded token:", req.user);
        next()
    }catch (error){
         return res.status(401).json({ message: "Invalid token" });
    }
}

export const verifyAdmin= async (req,res,next)=>{
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized" });
  }
    
    try{
         const token = authHeader.split(" ")[1];
        const decoded=jwt.verify(token,process.env.JWT_SECRET);

        const admin=await User.findById(decoded.id);
        if(!admin || admin.role !== "admin"){
            return res.status(403).json ({messgae:"Forbidden"})
        }
        req.admin=admin;
        next();
    }catch(error){
        console.log(error);
         return res.status(401).json({ message: "Invalid token" });
    }
}