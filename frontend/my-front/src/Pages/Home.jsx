import {useNavigate} from "react-router-dom"
import {useEffect} from "react"
import "./Home.css"

function HomePage(){

    const navigate=useNavigate()
     console.log("Home",localStorage.getItem("token"))
    useEffect(()=>{
        const token =localStorage.getItem("token");
        if(!token){
            navigate("/login")
        }
    },[navigate])
    

    return (
        <div className="page">
      <h2>Welcome to User Management System</h2>
      <p>This is the home page.</p>
          
        {/* <button onClick={handleLogout} style={{ margin: '10px' }} >LogOut</button> */}
        <button onClick={()=>navigate('/profile')}style={{ margin: '10px' }} >Go To Profile</button>
    </div>
    )
}
export default HomePage