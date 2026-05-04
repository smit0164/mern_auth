import mongoose,{connect} from "mongoose"

export const connectDB = async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL);
        console.log("MONGODB CONNECTED SUCCESSFULLY!");
    }catch(error){
      console.error(error);
      process.exit(1);
    }
}