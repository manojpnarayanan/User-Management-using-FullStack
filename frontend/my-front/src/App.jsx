import {BrowserRouter as Router,Routes,Route} from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Header from "./Components/Header/Header"
import Home from "./Pages/Home"
import Signup from "./Pages/SignUp"
import Login from "./Pages/Login"
import PrivateRoute from "./PrivateRoute"
import AuthenticatedLayout from "./Components/AutheticatedLayout"
import UnauthenticatedLayout from "./Components/UnauthenticatedLayout"
import ProfilePage from "./Pages/ProfilePage"
import Adminlogin from "./Pages/adminlogin"
import AdminDashboard from "./Pages/Admindashboard";

function App(){

  return (
    <Router>
      
      <Routes>
       <Route element={<UnauthenticatedLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Route>

        <Route element={<AuthenticatedLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<ProfilePage />} />
          
          {/* Add other protected routes here */}
        </Route>
        <Route path="/admin/login" element={<Adminlogin/>} />
        <Route path="/admin/admindashboard" element={<AdminDashboard/>} />
      </Routes>
         <ToastContainer position="top-center" autoClose={3000} />
    </Router>
  )
}
export default App