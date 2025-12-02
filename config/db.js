import mongoose, { mongo } from "mongoose";

async function connectDB(uri){
    try{
        mongoose.set("strictQuery",true);
        await mongoose.connect(uri);
        console.log("Database connected");
    }catch(e){
        console.error(e);
        exit(1);
    }
}
export default connectDB;