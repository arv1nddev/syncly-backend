import {clients,userSockets,rooms} from "../connectionManager.js";

const sendMessageToUser = (sender,reciever,payload) =>{
    const socket = clients.get(reciever);
    if(socket && socket.READYSTATE==1){
        socket.send(JSON.stringify(sender,payload));
    }
}
export default sendMessageToUser;