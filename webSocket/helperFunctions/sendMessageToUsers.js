import {clients,userSockets,rooms} from "../connectionManager.js";

export const sendMessageToUsersArray = (users,payload) =>{
    for( const [username,socket] of userSockets){
        if(users.includes(username)){
            socket.send(JSON.stringify(payload));
        }
    }
}
export const sendMessageToUsersSet = (users,payload) =>{
    for( const [username,socket] of userSockets){
        if(users.has(username)){
            socket.send(JSON.stringify(payload));
        }
    }
}