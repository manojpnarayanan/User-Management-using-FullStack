import {createSlice} from "@reduxjs/toolkit"

const initialState={
    isAuthenticated:!!localStorage.getItem("token"),
    user:JSON.parse(localStorage.getItem("user")) || null,
    token: localStorage.getItem("token") || null,
    profileImage:JSON.parse(localStorage.getItem("user"))?.profileImage|| null,
}

const authSlice=createSlice({
    name:"auth",
    initialState,
    reducers:{
        login(state,action){
            const {token,user}=action.payload || null;
            state.isAuthenticated=true;
            state.token=token;
            state.user=user;
            state.profileImage=user?.profileImage || null;

            if(token&& user){
                localStorage.setItem("token",token);
                localStorage.setItem("user",JSON.stringify(user));
            }
        },
        logOut(state){
            state.isAuthenticated=false;
            state.user=null;
            state.token=null;
            state.profileImage=null;

            localStorage.removeItem("token");
            localStorage.removeItem("user");
        },

    }
})

export const {login,logOut} =authSlice.actions;
export default authSlice.reducer