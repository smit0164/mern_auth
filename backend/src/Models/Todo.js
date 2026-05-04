import mongoose from "mongoose";
const todoSchema = new mongoose.Schema(
  {
    user:{
        type:String,
        required:true,
        ref:"User"
    },
    title:{
        type:String,
        required:[true,"Title is required."],
        trim:true
    },
    description:{
        type:String,
        trim:true,
        required:[true,"Description is required"]
    },
    isCompleted:{
       type:Boolean,
       default:false
    }
  },
  {timestamps:true}
);
const Todo = mongoose.model("Todo",todoSchema);
export default Todo;
