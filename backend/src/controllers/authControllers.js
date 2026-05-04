import User from '../Models/User.js'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs';
const sendTokenCookie = (res,id)=>{
   const token = jwt.sign({id:id},process.env.JWT_SECRET,{
    expiresIn:"7d",
   });
   res.cookie("token",token,{
      httpOnly:true,
      secure:false,
      maxAge:7*24*60*1000,
   });
};
export  const register = async(req,res) =>{
    const{name,email,password} = req.body;
    try{
        const existingUser = await User.findOne({email});
        if(existingUser){
           return res.status(400).json({message:"Email already registered"});
        }
        const user = await User.create({name,email,password});
        sendTokenCookie(res,user._id);
        res.status(201).json({
           _id:user._id,
           name:user.name,
           password:user.password,
           email:user.email
        });
    }catch(error){
      res.status(500).json({message1:error.message})
    }
};
export const login = async(req,res)=>{
   const{email,password}=req.body;
   try{
      const user = await User.findOne({email});
      if(!user){
         res.status(401).json({message:"Email OR Password does not exist"});
      }
      if(!await bcrypt.compare(password,user.password)){
         res.status(401).json({message:"Email OR Password does not match."});
      }
      sendTokenCookie(res,user._id);
      res.status(200).json({message:"Login successfully"});
   }catch(error){
      res.status(500).json({message:error.message});
   }
};
export const logout = (req,res)=>{
 res.cookie("token","",{maxAge:0});
 res.status(200).json({message:"Logged out successfully"});
};

export const getMe = async(req,res)=>{
  res.status(200).json(req.user);
};