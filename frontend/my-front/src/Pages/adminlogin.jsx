import { useState } from "react";
import "./form.css";
import { useDispatch } from "react-redux";
import axios from "axios";
import { login } from "../store/adminSlice";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";


export default function AdminLoginPage(){
    const [email,setEmail]=useState("")
    const [password,setPassword] = useState("");
    const dispatch=useDispatch();
    const navigate=useNavigate();

    const handleLogin=async (e)=>{
        e.preventDefault();
        try{
            const res=await axios.post("http://localhost:3000/admin/login",{email,password});
            const{token,admin}=res.data;
            dispatch(login({token,admin}))
            navigate("/admin/admindashboard");
            toast.success("Logged in successfully")
        }catch (error){
            console.log(error);
            toast.error("Login Failed")
        }
    }
    return(
        <div className="form-container" > 
        <h2>Admin Login</h2>
        <form onSubmit={handleLogin}>
            <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Enter Email" />
            <input value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" type="password" />
            <button type="submit" >Login</button>
        </form>
        </div>
    )
}