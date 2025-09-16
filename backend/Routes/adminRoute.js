import express from "express" 
import { adminLogin, getAllUsers,
          deleteUsers,editUser ,
          createUserController} from "../controller/adminController.js"
import { verifyAdmin } from "../middleware.js";


const router=express.Router();
router.post("/login",adminLogin);
router.get("/admindashboard",verifyAdmin,getAllUsers);
router.delete("/admindashboard/users/:id",verifyAdmin,deleteUsers);
router.put('/admindashboard/users/:id',verifyAdmin,editUser);
router.post("/admindashboard/users",verifyAdmin,createUserController);

export default router