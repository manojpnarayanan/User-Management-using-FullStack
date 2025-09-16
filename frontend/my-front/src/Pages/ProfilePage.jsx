import {useState,useEffect} from "react";
import axios from "axios"
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import {useDispatch} from "react-redux"
import { login } from "../store/authSlice";


function ProfilePage(){
    const user=useSelector((state)=>state.auth.user)
    const token=useSelector((state)=>state.auth.token);
    const dispatch=useDispatch();
    const [imagePreview,setImagePreview]=useState(null);
    const [uploadedImageUrl,setUploadedImageUrl]=useState(null);

    useEffect(()=>{
        if(user?.profileImage){
            setUploadedImageUrl(`http://localhost:3000${user.profileImage}`);
        }
    },[user])

    


    const handleImageChange=async (e)=>{
        const file=e.target.files[0];
        if(!file)return;

        const reader=new FileReader();
        reader.onloadend=()=>{
            setImagePreview(reader.result);
        };
        reader.readAsDataURL(file);
        const formData=new FormData();
        formData.append("profileImage",file);
        try{
            const res=await axios.post('http://localhost:3000/profile',formData,{
                headers:{"Content-Type":"multipart/form-data",
                Authorization:`Bearer ${token}`
                }
            });
            const updatedImage = res.data.imageUrl;
            setUploadedImageUrl(`http://localhost:3000${updatedImage}`);
            dispatch(login({token,user:{...user,profileImage:updatedImage}}))
            toast.success("Profile image updated successfully!");
        }catch (error){
            console.log(error);
            toast.error("Failed to upload image!");
        }
    }

//     const styles = {
//     container: {
//         display: "flex",
//         flexDirection: "column",
//         alignItems: "center",
//         padding: "2rem",
//         fontFamily: "Arial, sans-serif",
//     },
//     profileImageContainer: {
//         width: "200px",
//         height: "200px",
//         marginBottom: "1rem",
//         border: "2px solid #ccc",
//         borderRadius: "50%",
//         overflow: "hidden",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         backgroundColor: "#f0f0f0",
//     },
//     image: {
//         width: "100%",
//         height: "100%",
//         objectFit: "cover",
//     },
//     placeholder: {
//         color: "#999",
//     },
//     input: {
//         marginBottom: "1rem",
//     },
//     note: {
//         fontSize: "0.9rem",
//         color: "#666",
//     },
// };

    // return(
    //     <div style={styles.container} >
    //         <div style={styles.profileImageContainer} >
    //             {uploadedImageUrl?(
    //                 <img src={uploadedImageUrl} alt="Uploaded Profile" style={styles.image} />
    //             ):imagePreview ? (
    //                 <img src={imagePreview} alt="Preview" style={styles.image} />
    //             ):(
    //                  <div style={styles.placeholder}>No Image</div>
    //             )}
    //         </div>
    //          <input type="file" accept="image/*" onChange={handleImageChange} style={styles.input} />
    //           <p style={styles.note}>Upload JPG/PNG profile image</p>
    //     </div>
    // )

     const styles = {
        wrapper: {
            display: "flex",
            minHeight: "80vh",
            fontFamily: "Arial, sans-serif",
        },
        sidebar: {
            width: "300px",
            backgroundColor: "#f8f9fa",
            padding: "20px",
            borderRight: "1px solid #ddd",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
        },
        profileImageContainer: {
            width: "150px",
            height: "150px",
            borderRadius: "50%",
            overflow: "hidden",
            border: "2px solid #ccc",
            marginBottom: "15px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "#eee",
        },
        image: {
            width: "100%",
            height: "100%",
            objectFit: "cover",
        },
        placeholder: {
            color: "#999",
            textAlign: "center",
        },
        input: {
            marginBottom: "10px",
            width: "100%",
        },
        main: {
            flex: 1,
            padding: "30px",
        },
        userDetailRow: {
            marginBottom: "10px",
        },
        label: {
            fontWeight: "bold",
        },
    };

    return (
        <div style={styles.wrapper}>
            <div style={styles.sidebar}>
                <div style={styles.profileImageContainer}>
                    {uploadedImageUrl ? (
                        <img src={uploadedImageUrl} alt="Uploaded Profile" style={styles.image} />
                    ) : imagePreview ? (
                        <img src={imagePreview} alt="Preview" style={styles.image} />
                    ) : (
                        <div style={styles.placeholder}>No Image</div>
                    )}
                </div>
                <h3>{user?.name || "Unnamed User"}</h3>
                <input type="file" accept="image/*" onChange={handleImageChange} style={styles.input} />
                <p style={{ fontSize: "0.8rem", color: "#666", textAlign: "center" }}>Upload JPG/PNG image</p>
            </div>

            
            <div style={styles.main}>
                <h2>User Details</h2>
                <div style={styles.userDetailRow}>
                    <span style={styles.label}>Name: </span>
                    {user?.name || "N/A"}
                </div>
                <div style={styles.userDetailRow}>
                    <span style={styles.label}>Email: </span>
                    {user?.email || "N/A"}
                </div>
                <div style={styles.userDetailRow}>
                    <span style={styles.label}>Joined On: </span>
                    {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "N/A"}
                </div>
            </div>
        </div>
    );
}
export default ProfilePage