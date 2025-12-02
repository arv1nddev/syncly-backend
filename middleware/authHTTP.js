import jwt from "jsonwebtoken";
import User from "../models/userModel.js";
import dotenv from "dotenv"
dotenv.config();

const JWT_KEY = process.env.JWT_KEY ;
async function authHTTP(req,res,next){
    const authHTTP = req.headers.authorization;
    if(!authHTTP || !authHTTP.startsWith("Bearer ")){
        return res.status(401).json({'message' : "no token"})
    }
    const token = authHTTP.split(" ")[1];
    try{
        const payload = jwt.verify(token,JWT_KEY);
        const user = await User.findById(payload.id).select("-password");
        if(!user){
            return res.status(401).json({"message" : "invalid token"});
        }

        req.user=user;
        next();
    }catch(e){
        console.error(e);
        return res.status(401).json({"message" : "Unautorized"})
    }
}
export default authHTTP;