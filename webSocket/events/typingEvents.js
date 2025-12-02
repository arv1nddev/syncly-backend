import sendMessageToUser from "../helperFunctions/sendMessageToUser.js";

export const typingEvent = async(authedWs,data) => {
    switch(data.type){
        case "started" : {
            sendMessageToUser(data.to,data.payload);
            break;
        }
        case "stopped" : {
            sendMessageToUser(data.to,data.payload);
            break;
        }
        default : {
            authedWs.send(JSON.stringify({
                type : "typingTypeError",
                payload : {message : "no such  typing type exists",typeSent : data.type}
            }))
            break;
        }
    }
}

export default typingEvent;