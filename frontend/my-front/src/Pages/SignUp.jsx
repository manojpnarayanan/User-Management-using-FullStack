import {useState} from "react"
import "./form.css"
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { login } from "../store/authSlice";
import {useNavigate} from "react-router-dom"

function Signup(){

    const navigate=useNavigate();
    const dispatch=useDispatch();
    const [form,setForm] =useState({
        name:"",
        email:"",
        password:"",   
    })

    const handleChange=  (e)=>{
        setForm({...form,[e.target.name]:e.target.value})
    }
    const handleSignup= async (e)=>{
        e.preventDefault();
        
        try{
            const response=await fetch('http://localhost:3000/signup',{
                method:"POST",
                headers:{"Content-Type":"application/json"},
                body:JSON.stringify(form)
            })

            const data=await response.json();

            if(response.ok){
                dispatch(login({token:data.token,user:data.user}));
                 toast.success("Signup successful!");
                 setForm({ name: "", email: "", password: "" });
                 navigate("/login");
            }else{
                toast.error(data.message || "Signup Failed");
            }
        }catch(error){
            console.log(error)
             toast.error(error.message || "Signup Error.");
        }
        
        
    }

    return(
        <div className="form-container" >
            <h2>SignUp</h2>
            <form onSubmit={handleSignup}>
                <input type="text" name="name" placeholder="Name"
                value={form.name} onChange={handleChange} required />
                <input type="email" name="email" placeholder="Email"
                value={form.email} onChange={handleChange} required />
                <input type="password" name="password" placeholder="Password"
                value={form.password} onChange={handleChange} required />
                <button type="submit" >Signup</button>
            </form>
        </div>
    )
}

export default Signup