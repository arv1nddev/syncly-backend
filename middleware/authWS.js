import jwt from "jsonwebtoken";
import dotenv from "dotenv"
dotenv.config();

const JWT_KEY = process.env.JWT_KEY ;

const authWS = function async (ws,res){
    try{
        const auth = req.headers.authorization;
        if(!auth || !auth.startsWith("Bearer ")){
            ws.send(JSON.Stringify({
                "type" : "error",
                "payload" : {'message' : "no token"}
            }));
            ws.close();
            return;
        }
        const token = auth.split(" ")[1];
        const user = jwt.verify(token,JWT_KEY);
        if(!user){
            ws.send(JSON.Stringify({
                "type" : "error",
                "payload" : {'message' : "invalid token"}
            }));
            ws.close();
            return;
        }

        ws.user=user;
        return ws;
    }catch(e){
        console.error(e);
        ws.send(JSON.Stringify({
                "type" : "error",
                "payload" : {'message' : "unauthorized"}
            }));
        ws.close();
    }
}

export default authWS;