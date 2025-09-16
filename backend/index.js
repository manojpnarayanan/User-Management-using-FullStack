import express from "express"
import cors from "cors"
import ConnectDb from "./connectdb.js"
import userRoutes from "./Routes/userRoute.js"
import adminRoutes from "./Routes/adminRoute.js"
import path from "path";

const app=express();

app.use(cors({
    origin:'http://localhost:5173',
    credentials:true
}));

app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use('/uploads', express.static(path.join(path.resolve(), 'uploads')));
ConnectDb();


app.use("/",userRoutes)
app.use("/admin",adminRoutes)

app.listen(3000,()=>{
    console.log("Server is Running")
})