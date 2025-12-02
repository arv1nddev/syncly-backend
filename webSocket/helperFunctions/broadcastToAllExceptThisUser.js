import {clients,userSockets,rooms} from "../connectionManager.js";

const broadcastToAllExceptThisUser = (username,payload) =>{
    for( const [otheruser,socket] of clients){
        if(otheruser !== username){
            socket.send(JSON.stringify(payload));
        }
    }
}
export default broadcastToAllExceptThisUser;