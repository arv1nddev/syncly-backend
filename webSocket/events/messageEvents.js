import Message from "../../models/messageModel.js";
import Chat from "../../models/chatModel.js";
import sendMessageToUser from "../helperFunctions/sendMessageToUser.js";
import sendMessageToUsers from "../helperFunctions/sendMessageToUser.js";


export const messageEvent = async(authedWs,data) => {
    switch(data.type){
        case "direct" : {
            await Message.create({
                sender : authedWs.user.id,
                chat : data.chatId,
                text : data.payload,
            })
            sendMessageToUser(data.to,data.payload);
            await Chat.findByIdAndUpdate(data.chatId,{
                $set : {
                    updatedAt : Date.now,
                    latestMessage : data.payload
                }
            })
            break;
        }
        case "group" : {
            await Message.create({
                sender : authedWs.user.id,
                chat : data.chat,
                text : data.payload,
            })
            sendMessageToUsers(data.to,data.payload);
            break;
        }
        default : {
            authedWs.send(JSON.stringify({
                type : "messageTypeError",
                payload : {message : "no such  message type exists",typeSent : data.type}
            }))
            break;
        }
    }
}

export default messageEvent;