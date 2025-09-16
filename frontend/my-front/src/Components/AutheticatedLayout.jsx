import {Outlet, Navigate } from "react-router-dom"
import Header from "./Header/Header"


export default function AuthenticatedLayout(){

    const token=localStorage.getItem("token");
    if(!token){
        return <Navigate to="/login" replace/>
    }
    return (
        <div>
            <Header/>
            <Outlet/>
        </div>
    )
}