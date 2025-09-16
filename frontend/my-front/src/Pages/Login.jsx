import {useState} from "react"
import "./form.css"
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { login } from "../store/authSlice";
import { useDispatch } from "react-redux";
 
function Login(){

    const dispatch=useDispatch();
    const navigate=useNavigate();

    const [form,setForm] = useState({
        email:"",
        password:"",
    });
    const handleChange=async (e)=>{
        setForm({...form,[e.target.name]:e.target.value});
    }


    const handleLogin=async (e)=>{
        e.preventDefault();
        try{
            const response=await fetch('http://localhost:3000/login',{
                method:"POST",
                headers:{"Content-Type":"application/json"},
                body:JSON.stringify(form)
            });
            const data=await response.json();
             
            if (!response.ok) {
            toast.error(data.message || "Login failed");
            return;
            }
            if(response.ok){
                dispatch(login({token:data.token,user:data.user}));
                toast.success("Logged Succcessfully");
                navigate("/");
            }        
        }catch (error){
            toast.error("Login failed: " + error.message);
        }
    }

    return(
        <div className="form-container" > 
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
            <input type="email" name="email" placeholder="Email" value={form.email}
            onChange={handleChange} required  />
            <input type="password" name="password" placeholder="Password" value={form.password}
            onChange={handleChange} required
            />
            <button type="submit" >Login</button>
        </form>
         <p>
        Don't have an account? <Link to="/signup">Sign up here</Link>
         </p>
         <div className="admin-login-link">
            <Link to="/admin/login">Admin Login</Link>
        </div>
        </div>
    )
}
export default Login