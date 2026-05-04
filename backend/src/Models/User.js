import mongoose from "mongoose";
import bcrypt from "bcryptjs";
const userSchema = new mongoose.Schema(
{
    name:{
        type:String,
        required:[true,"Name is required."],
        trim:true
    },
    email:{
        type:String,
        required:[true,"Email is required."],
        unique:true,
        lowercase:true
    },
    password:{
        type:String,
        required:[true,"Password is required."]
    }
},{
    timestamps:true
}
);
userSchema.pre("save",async function(next){
    if(!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password,12);
});
const User = mongoose.model("User",userSchema);
export default User;