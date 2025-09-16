import { useDispatch, useSelector } from "react-redux";
import axios from "axios"
import { useEffect, useState } from "react";
import { setUsers, deleteUser, updateUser } from "../store/adminSlice"
import "./admindashboard.css"
import { logOut } from "../store/adminSlice";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";


export default function AdminDashboard() {
    const dispatch = useDispatch();
    const users = useSelector((state) => state.admin.users);
    const token = useSelector((state) => state.admin.token);
    const [searchterm, setsearchTerm] = useState("");
    const [editingUser, seteditingUser] = useState(null);
    const [editFormData, seteditFormDate] = useState({ name: "", email: "" });
    const [showCreateForm,setshowCreateForm]=useState(false);
    const [createFormData,setcreateFormData]=useState({
        name:"",
        email:"",
        password:""
    })

    const navigate = useNavigate();
    console.log("users", users);
    const handleSearch = async () => {
        if (!searchterm.trim()) return;
        try {
            const res = await axios.get(`http://localhost:3000/admin/admindashboard?search=${searchterm}`, {
                headers: { Authorization: `Bearer ${token}` }
            })
            if (res.data.users.length === 0) {
                toast.info("No users found")
            }
            dispatch(setUsers(res.data.users))
        } catch (error) {
            console.log(error);
        }
    }
    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:3000/admin/admindashboard/users/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            dispatch(deleteUser(id));
        } catch (error) {
            console.log(error);
        }
    }
    useEffect(() => {
        if (!token) {
            console.warn("No token found, redirecting to login...");
            navigate("/admin/login");
            return;
        }
        const fetchUsers = async () => {
            try {
                const res = await axios.get("http://localhost:3000/admin/admindashboard", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                console.log("Fetched by useEffect", res.data)
                dispatch(setUsers(res.data.users));
            } catch (error) {
                console.log(error)
            }
        };
        fetchUsers();
    }, [dispatch, token]);

    const startEditing = (user) => {
        seteditingUser(user._id);
        seteditFormDate({ name: user.name, email: user.email });
    }
    const cancelEditing = () => {
        seteditingUser(null);
        seteditFormDate({ name: "", email: "" });
    }

    const handleEditSubmit = async (id) => {
        try {
            const res = await axios.put(`http://localhost:3000/admin/admindashboard/users/${id}`, editFormData, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            dispatch(updateUser(res.data.user));
            cancelEditing();

        } catch (error) {
            console.log(error);
        }
    }
    const handleLogout = () => {
        dispatch(logOut());
        navigate("/admin/login")
    }
    const handleCreateUser=async(req,res)=>{
        try{
            const res=await axios.post(`http://localhost:3000/admin/admindashboard/users`,createFormData,{
                headers:{Authorization:`Bearer ${token}`,
            "Content-Type":"application/json"
            }
            });
            dispatch(setUsers([...users,res.data.user]));
            toast.success("User created successfully");
            setcreateFormData({name:"",email:"",password:""});
            setshowCreateForm(false);
        }catch(error){
            console.log(error);
            toast.error(error.response?.data?.message || "Failed to create User")
        }
    }

    //     return (
    //         <div className="dashboard-container" >
    //             <h1>Admin DashBoard</h1>
    //             <div className="top-bar">
    //                 <button className="create-user-btn">Create User</button>
    //                 <button className="logout-btn">Logout</button>
    //             </div>

    //             <div className="search-bar" >
    //                 <input value={searchterm} onChange={(e) => setsearchTerm(e.target.value)} placeholder="Search..." />
    //                 <button onClick={handleSearch} >Search</button>
    //             </div>
    //             <ul className="user-list" >
    //                 {users?.length > 0 ? (
    //                     users.map((user) => (
    //                         <li key={user._id} >
    //                             {/* {user.name}-{user.email}
    //                         <button onClick={()=>handleDelete(user._id)} >Delete User</button>
    //                          <button onClick={()=>startEditing(user)} >Edit</button> */}
    //                             {editingUser === user._id ? (
    //                                 <>
    //                                     <input
    //                                         type="text"
    //                                         value={editFormData.name}
    //                                         onChange={(e) => seteditFormDate({ ...editFormData, name: e.target.value })}
    //                                     />
    //                                     <input
    //                                         type="email"
    //                                         value={editFormData.email}
    //                                         onChange={(e) => seteditFormDate({ ...editFormData, email: e.target.value })}
    //                                     />
    //                                     <button onClick={() => handleEditSubmit(user._id)}>Save</button>
    //                                     <button onClick={cancelEditing}>Cancel</button>
    //                                 </>
    //                             ) : (
    //                                 <>
    //                                     {user.name} - {user.email}
    //                                     <button onClick={() => handleDelete(user._id)}>Delete</button>
    //                                     <button onClick={() => startEditing(user)}>Edit</button>
    //                                 </>
    //                             )}

    //                         </li>
    //                     ))
    //                 ) : (
    //                     <p>No users Found</p>
    //                 )}
    //             </ul>
    //         </div>
    //     )

    return (
        <div className="dashboard-container">
            <h1>Admin Dashboard</h1>
            <div className="top-bar">
               <button className="create-user-btn" onClick={() => setshowCreateForm(true)}>Create User</button>
                <button className="logout-btn" onClick={handleLogout} >Logout</button>
            </div>

            <div className="search-bar">
                <input value={searchterm} onChange={(e) => setsearchTerm(e.target.value)} placeholder="Search..." />
                <button onClick={handleSearch}>Search</button>
            </div>

            <div className="table-container">
                <div className="table-header">
                    <span>Profile</span>
                    <span>Name</span>
                    <span>Email</span>
                    <span>Created At</span>
                    <span>Actions</span>
                </div>

                {users?.length > 0 ? (
                    users.map((user) => (
                        <div key={user._id} className="table-row">
                            <div className="table-cell profile-img">
                                <img src={user.profileImage ? `http://localhost:3000${user.profileImage}` : "/default-avatar.png"} alt="avatar" />
                            </div>
                            <div className="table-cell">
                                {editingUser === user._id ? (
                                    <input
                                        type="text"
                                        value={editFormData.name}
                                        onChange={(e) => seteditFormDate({ ...editFormData, name: e.target.value })}
                                    />
                                ) : (
                                    user.name
                                )}
                            </div>
                            <div className="table-cell">
                                {editingUser === user._id ? (
                                    <input
                                        type="email"
                                        value={editFormData.email}
                                        onChange={(e) => seteditFormDate({ ...editFormData, email: e.target.value })}
                                    />
                                ) : (
                                    user.email
                                )}
                            </div>
                            <div className="table-cell">{new Date(user.createdAt).toLocaleDateString()}</div>
                            <div className="table-cell actions">
                                {editingUser === user._id ? (
                                    <>
                                        <button className="save-btn" onClick={() => handleEditSubmit(user._id)}>Save</button>
                                        <button className="cancel-btn" onClick={cancelEditing}>Cancel</button>
                                    </>
                                ) : (
                                    <>
                                        <button className="edit-btn" onClick={() => startEditing(user)}>Edit</button>
                                        <button className="delete-btn" onClick={() => handleDelete(user._id)}>Delete</button>
                                    </>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="no-users">No users found</p>
                )}
            </div>
            {showCreateForm && (
    <div className="create-user-form">
        <h3>Create New User</h3>
        <input
            type="text"
            placeholder="Name"
            value={createFormData.name}
            onChange={(e) => setcreateFormData({ ...createFormData, name: e.target.value })}
        />
        <input
            type="email"
            placeholder="Email"
            value={createFormData.email}
            onChange={(e) => setcreateFormData({ ...createFormData, email: e.target.value })}
        />
        <input
            type="password"
            placeholder="Password"
            value={createFormData.password}
            onChange={(e) => setcreateFormData({ ...createFormData, password: e.target.value })}
        />
        <button onClick={handleCreateUser}>Create</button>
       <button onClick={() => setshowCreateForm(false)}>Cancel</button>

    </div>
)}

        </div>

        
    );

}