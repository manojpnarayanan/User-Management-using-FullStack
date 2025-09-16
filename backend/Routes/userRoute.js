import express from "express"
import {registerUser,loginUser,uploadImage} from "../controller/userController.js"
import upload from "../multer.js"
import path from "path";
import {verifyToken} from "../middleware.js"

const router=express.Router();

router.post("/signup",registerUser)
router.post("/login",loginUser)
router.post("/profile",verifyToken,upload.single('profileImage'),uploadImage)

export default router