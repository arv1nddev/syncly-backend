import http from "http";
import dotenv from "dotenv";
import connectDB  from "./config/db.js"
import app from "./app.js";
import {WebSocketServer} from "ws";
import {connectionManager} from "./webSocket/connectionManager.js";
import heartbeat from "./utils/heartBeat.js"

dotenv.config();

const PORT=process.env.PORT || 3000;
const MONGO_URI=process.env.MONGO_URI || "mongodb://127.0.0.1:27017/chat";

async function start(){
    connectDB(MONGO_URI);
    
    const server = http.createServer(app);
    const wss = new WebSocketServer({server});

    wss.on("connection",(ws,req)=>{
        console.log("New ws connection");
        connectionManager(ws,req,wss);
    });
    
    //handles both dead connections and websocket server close
    heartbeat(wss);

    server.listen(PORT,'0.0.0.0',()=>{
        console.log(`server listening on  http://localhost:${PORT}`);
    });
}

start().catch(e=>{
    console.error(e);
    process.exit(1);
})