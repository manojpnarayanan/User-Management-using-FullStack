import {Link ,useNavigate} from "react-router-dom"
import "./Header.css"
import {useSelector , useDispatch} from "react-redux"
import {logOut } from '../../store/authSlice'

// function Header(){

//      const navigate=useNavigate();
//     const token=localStorage.getItem("token");

//     const handleLogout=()=>{
//         localStorage.getItem("token");
//         navigate("/login")
//     }
//     return (
//         <header className="header" >
//             <nav>
//                 {token? (
//                     <>
//                     <h1>Welcome to UserManagement</h1>
//                     </>
//                 ):(
//                     <>
//                             <Link to="/login">
//                             <button>Login</button>
//                             </Link>
//                             <Link to="/signup">
//                             <button>Signup</button>
//                             </Link>
//                     </>
//                 )}
//             </nav>

//         </header>
//     )
// }

// export default Header

const Header=()=>{
    const {isAuthenticated,user}=useSelector((state)=>state.auth);
    const dispatch=useDispatch();
    const navigate=useNavigate();

    const handleLogOut=()=>{
        dispatch(logOut());
        navigate("/login");
    }

    // return(
    //     <nav>
    //         {isAuthenticated ? (
    //             <>
    //             <span>Welcome {user?.name}</span>
    //             <button onClick={handleLogOut} >LogOut</button>
    //             </>
    //         ):(
    //             <>
    //              <Link to="/login">
    //                 <button>Login</button>
    //               </Link>
    //                 <Link to="/signup">
    //                 <button>Signup</button>
    //                 </Link>
    //             </>
    //         )}
    //     </nav>
    // )

    return (
        <header className="header">
            <div className="left-section">
                {isAuthenticated ? (
                    <span>Welcome {user?.name}</span>
                ) : (
                    <nav>
                        <Link to="/login"><button>Login</button></Link>
                        <Link to="/signup"><button>Signup</button></Link>
                    </nav>
                )}
            </div>
            <div className="right-section">
                {isAuthenticated && (
                    <button onClick={handleLogOut}>LogOut</button>
                )}
            </div>
        </header>
    );
}
export default Header