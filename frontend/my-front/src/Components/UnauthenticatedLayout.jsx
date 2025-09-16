import {Outlet,Navigate} from "react-router-dom"
import Header from "./Header/Header"

export default function UnautheticatedLayout(){

    const token=localStorage.getItem("token");
    if(token){
        return <Navigate to="/" replace/>
    }

    return (
        <div>
        
            <Outlet/>
        </div>
    )
}