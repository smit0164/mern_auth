import React from "react";
import API from "../api/axios";
import { useState,useEffect } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { useNavigate,Navigate } from "react-router";
const Login = () => {
   const {login} = useAuth();
   const [email,setEmail] = useState(null);
   const [password,setPassword] = useState(null);
   const navigate = useNavigate();
   const handleSubmit = async(e)=>{
     e.preventDefault();
     try{
       await login(email,password);
       toast.success("login successfully.");
       navigate('/dashboard');
     }catch(error){
      console.log(error)
      toast.error(`Something went wrong :${error} `);
     }
   };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
        
        {/* Title */}
        <h2 className="text-2xl font-bold text-center mb-6">
          Login to your account
        </h2>

        {/* Form */}
        <form onSubmit={(e)=>handleSubmit(e)} className="flex flex-col gap-4">
          
          {/* Email */}
          <input
            type="email"
            onChange={(e)=>setEmail(e.target.value)}
            placeholder="Enter your email"
            className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Password */}
          <input
            type="password"
            onChange={(e)=>setPassword(e.target.value)}
            placeholder="Enter your password"
            className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Button */}
          <button
            type="submit"
            className="bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition"
          >
            Login
          </button>
        </form>

        {/* Signup link */}
        <p className="text-center text-sm mt-4">
          Don’t have an account?
           <span
            onClick={() => navigate("/register")}
            className="text-blue-500 cursor-pointer hover:underline"
          >
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;