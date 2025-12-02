import authWS from "../middleware/authWS.js";
import statusEvent from "./events/statusEvents.js"
import typingEvent from "./events/typingEvents.js"
import messageEvent from "./events/messageEvents.js"
import readReceiptsEvent from "./events/readReceiptsEvents.js"

export const clients = new Map(); //username : ws
export const userSockets = new Map(); // ws : username
export const rooms = new Map(); // groupname : <username : ws>

export const connectionManager = async (ws,req,wss) =>{
    ws.on('pong',()=>{
        ws.isAlive=true;
    });
    
    try{
        const authedWs=authWS(ws,req);

        const username=authedWs.user.username;

        clients.set(username,authedWs);
        userSockets.set(authedWs,username);


        //handling all type of messages/events

        authedWs.on("message",function(raw){
            try{
                const data = JSON.parse(raw);

                switch(data.event){
                    case "message" : {
                        messageEvent(authedWs,data);
                        break;
                    }
                    case "status" : {
                        statusEvent(authedWs,data);
                        break;
                    }
                    case "typing" : {
                        typingEvent(authedWs,data)
                        break;
                    }
                    case "readReciepents" : {
                        readReceiptsEvent(authedWs,data)
                        break;
                    }
                    default : {
                        authedWs.send(JSON.stringify({
                            type : "eventError",
                            payload : {message : "no such event exists",typeSent : data.event}
                        }))
                        break;
                    }
                }
                
            }catch(e){
                authedWs.send(JSON.stringify({
                    type : "error",
                    payload : {message : e.message,stack : e.stack}
                }));
            }

            console.log("recieved message",data);            
        })
    
    
        authedWs.on("close",function(){
            const username = userSockets.get(authedWs)
            if(username){
                clients.delete(username);
                userSockets.delete(authedWs);
            }
            console.log("client disconnected");
        });
    }catch(e){
        console.error(e);
        ws.send(JSON.stringify({
                type : "error",
                payload : {message : e.message,stack : e.stack}
            }));
        ws.close();
    }
}