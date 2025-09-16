import User from "../model/user.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import dotenv from "dotenv";
import path from "path";
import upload from "../multer.js"

dotenv.config();
export const registerUser=async (req,res)=>{
    const {name,email,password} =req.body;
    try{
        if(!name || !email || !password){
            return res.status(400).json({message:"All fields Required"})
        }
        if(!/^[A-Za-z\s]+$/.test(name)){
            return res.status(400).json({message:"Only alphabets allowed"})
        }
        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;

        if (!passwordRegex.test(password)) {
            return res.status(400).json({ message: "Password must be at least 6 characters long and should include 1 letter, 1 numerals ,1 special character" });
        }

        const existingUser=await User.findOne({email})
        if(existingUser){
            return res.status(400).json({message:"User already exists"})
        }
        const salt=await bcrypt.genSalt(10);
        const hashedPassword=await bcrypt.hash(password,salt)
        const newUser=new User({
            name,
            email,
            password:hashedPassword
        });
        
        await newUser.save();
        res.status(201).json({message:"User created successfully"})
    }catch (error){
        console.log(error)
        res.status(500).json({message:"Server Error"})
    }
}

export const loginUser=async (req,res)=>{
    const {email,password}=req.body;
    console.log(req.body)
    try{
        const user=await User.findOne({email})
        if(!user){
            return res.status(404).json({messgae:"User not Found"})
        }
        const JWT_SECRET = process.env.JWT_SECRET;

        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(401).json({message:"Invalid Credentials"})
        }
        const token=jwt.sign({
            userId:user._id,
            role:user.role},
            process.env.JWT_SECRET,
            {expiresIn:"7d"}
        )

    
           res.status(200).json({
            token,
            user:{
               _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            profileImage:user.profileImage}
           })
    }catch(error){
        console.log(error)
        res.status(500).json({message:"Servor error"})
    }
}

export const uploadImage=async (req,res)=>{
    // console.log("Headers:", req.headers);

    try{
        if(!req.file){
        return res.status(400).json({messgae:"No files uploaded"})
    }
    console.log("File Received",req.file)
    const userId=req.user.userId;
    const imageUrl=`/uploads/${req.file.filename}`;
    const updatedUser=await User.findByIdAndUpdate(
        userId,
        {profileImage:imageUrl},
        {new:true}
    )
    res.status(200).json({
        message:"File Uploaded Successfully",
        imageUrl:updatedUser.profileImage
    })

    }catch (error){
        console.log(error)
        res.status(500).json({message:"Server Error"})
    }
    
}