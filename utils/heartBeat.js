import {clients,userSockets} from "../webSocket/connectionManager.js";

const heartbeat = async function(wss){
    const interval = setInterval(()=>{
        wss.clients.forEach((ws)=>{
            if(!ws.isAlive) {
                const username = userSockets.get(ws)
                if(username){
                    clients.delete(username);
                    userSockets.delete(authedWs);
                }
                return ws.terminate();
            }
            ws.isAlive=false;
            ws.ping();
        });
    },30000);

    wss.on("close",()=>{
        clearInterval(interval);
    })
}

export default heartbeat;