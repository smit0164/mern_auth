import express from 'express'
import dotenv from 'dotenv'
import {connectDB} from '../src/config/db.js'
import authRoutes from '../src/routes/authRoutes.js'
import todoRoutes from '../src/routes/todoRoutes.js'
import cookieParser from "cookie-parser";
import cors from 'cors'
dotenv.config();
const PORT = process.env.PORT || 5000;
const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({origin: "http://localhost:5173",credentials: true}));
app.use('/api/auth',authRoutes);
app.use('/api/todos',todoRoutes);
connectDB();
app.listen(PORT,()=>{
   console.log(`Server is running on ${PORT} port`);
});