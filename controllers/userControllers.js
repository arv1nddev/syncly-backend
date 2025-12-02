import User from "../models/userModel.js";
import generateToken from "../utils/generateToken.js"
import bcrypt from "bcrypt";

export const signup = async (req,res)=>{
    try{
        const {username,password} = req.body;
        if(!username || !password){
            return res.status(400).json({"message" : "missing field"});
        }
        if(username.startsWith("_")){
            return res.status(400).json({"message" : "cant start with underscore"});
        }
        if(username !== username.toLowerCase()){
            return res.status(400).json({"message" : "username must be all lowercase"});
        }
        const exists = await User.findOne({username});
        if(exists){
            return res.status(400).json({"message" : "user already exists"});
        }
        const hashedPassword = await bcrypt.hash(password,10);
        const user = new User({
            username,
            password : hashedPassword
        })
        await user.save();
        const token = generateToken({id : user._id,username : user.username})
        res.json({token,user : {
            id : user._id,
            username,
        }})
    }catch(e){
        console.error(e);
        res.status(500).json({"message" : "signup failed/server error"})
    }
}

export const login = async (req,res)=>{
    try{
        const {username,password} = req.body;
        if( !username || !password) {
            return res.status(400).json({"message" : "missing field"});
        }
        if(username.startsWith("_")){
            return res.status(400).json({"message" : "cant start with underscore"});
        }
        if(username !== username.toLowerCase()){
            return res.status(400).json({"message" : "username must be all lowercase"});
        }
        const user = await User.findOne({username});
        if(!user){
            return res.status(400).json({"message" : "user does not exists"});
        }
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(401).json({"message" : "Invalid credentials"});
        }
        const token = generateToken({id : user._id});
        res.json({token,user : {id : user._id,username}});
    }catch(e){
        console.error(e);
        res.status(500).json({"message" : "login failed/server error"});
    }
}

export const searchUsers = async (req,res) => {
    try{
        const username = req.query.username ||"";
        if(!username.trim()){
            return res.json([]);
        }
        const users = await User.find({
            username : { $regex : "^"+username,$options : "i"}
        }).select("-password");
        console.log(users.typeof)
        if(users.length === 0){
            return res.json({"message" : "no user found"});
        }
        res.json(users);
    }catch(e){
        console.error(e);
        res.status(400).json({"message" : "unable to fetch usrs"});
    }
}