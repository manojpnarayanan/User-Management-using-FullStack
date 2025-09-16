import jwt from "jsonwebtoken";
import Admin from "../model/user.js";
import bcrypt from "bcryptjs";
import User from "../model/user.js";


export const adminLogin=async (req,res)=>{
    const {email,password}=req.body;
    try{
        const admin=await Admin.findOne({email,role:"admin"});
        console.log("Admin login attempt:", email, password);

    if(!admin) return res.status(400).json({message:"Invalid Credentials"});
    const isMatch=await bcrypt.compare(password,admin.password);
    if(!isMatch) return res.status(400).json({message:"Incorrect Password "});

    const token=jwt.sign({
        id:admin._id,
        role:admin.role},
        process.env.JWT_SECRET,
        {expiresIn:"1d"}
    );
    res.status(200).json({token,admin:{id:admin._id,email:admin.email,role:admin.role}});

    }catch (error){
        console.log(error)
        res.status(500).json({message:"Server Error"});
    }
}

export const getAllUsers= async (req,res)=>{
    try{
        const search=req.query.search || "";
        const regex=new RegExp(search,"i");

        const users=await User.find({role:"user",
            $or:[
                {name:regex},
                {email:regex},
            ]
        }).select("-password")
        res.status(200).json({users})

    }catch(error){
        console.log(error);
        res.status(500).json({message:"Internal server error"})
    }
}

export const deleteUsers=async (req,res)=>{
    try{
        const userId=req.params.id;
        const deleted=await User.findByIdAndDelete(userId);
        if(!deleted){
            return res.status(404).json({message:"User not Found"});
        }
        res.status(200).json({message:"User deleted Successfully"})
    }catch(error){
        console.log(error);
        res.status(500).json({message:"Internal Server Error"})
    }
}

export const editUser=async (req,res)=>{
    try{
        const updatedUser=await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        );
        if(!updatedUser){
            return res.status(404).json({message:"User not Found"})
        }
        res.status(200).json({user:updatedUser})
    }catch(error){
        console.log(error);
        res.status(500).json({ message: "Server Error" });
    }
}

export const createUserController=async (req,res)=>{
    try{
        const {name,email,password}=req.body;
        if(!name || !email || !password){
            return res.status(400).json({message:"All fields are Required"})
        }
        const existingUser=await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message:"Email is already in use"});
        }
        const hashedPAssword=await bcrypt.hash(password,10);
        const newUser=new User({
            name,
            email,
            password:hashedPAssword,
            role:"user"
        })
        await newUser.save();
        res.status(200).json({message:"User Created" , user:newUser})

    }catch(error){
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
        
    }
}