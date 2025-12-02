import jwt from "jsonwebtoken";
import dotenv from "dotenv"
dotenv.config();

const JWT_KEY = process.env.JWT_KEY || "changeMe";
const jwtExpiresIn = process.env.JWT_EXPIRES_IN || '15d';

function generateToken(payload){
    const token = jwt.sign(payload,JWT_KEY,{
        expiresIn : jwtExpiresIn,
    })
    return token;
}
export default generateToken;