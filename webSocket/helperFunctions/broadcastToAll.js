import {clients,userSockets,rooms} from "../connectionManager.js";

const broadcastToAllExceptThisUser = (payload) =>{
    for( const socket of userSockets.keys()){
        socket.send(JSON.stringify(payload));
    }
}
export default broadcastToAllExceptThisUser;