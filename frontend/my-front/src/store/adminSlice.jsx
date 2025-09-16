import { createSlice } from "@reduxjs/toolkit"; 
// import { logOut } from "./authSlice";
import { toast } from "react-toastify";

const initialState={
    isAuthenticated: !!localStorage.getItem('adminToken'),
    admin:JSON.parse(localStorage.getItem("admin"))|| null,
    token:localStorage.getItem('adminToken') ||null,
    users:[],
};

const adminSlice=createSlice({
    name:"admin",
    initialState,
    reducers:{
        login(state,action){
            const {admin,token} =action.payload;
            state.isAuthenticated=true;
            state.admin=admin;
            state.token=token;

            localStorage.setItem("adminToken",token);
            localStorage.setItem("admin",JSON.stringify(admin));
        },
        logOut(state){
            state.isAuthenticated=false;
            state.admin=null;
            state.token=null;
            state.users=[];

            localStorage.removeItem("adminToken");
            localStorage.removeItem("admin");
        },
        setUsers(state,action){
            state.users=action.payload
        },
        deleteUser(state,action){
            state.users=state.users.filter(user=>user._id !== action.payload);
             toast.success("User deleted Successfully");
        },
        updateUser(state,action){
            const updateUser=action.payload;
            state.users=state.users.map(user=>
                user._id=== updateUser._id ? updateUser :user
            );
            toast.success("User updated successfully")
        }
    }
})

export const {login,logOut,setUsers,deleteUser,updateUser}=adminSlice.actions
export default adminSlice.reducer