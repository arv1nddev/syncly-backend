import Message from "../../models/messageModel.js";
import Chat from "../../models/chatModel.js";
import {sendMessageToUsersSet} from "../helperFunctions/sendMessageToUsers.js";
import sendMessageToUser from "../helperFunctions/sendMessageToUser.js";

export const readReceiptsEvent = async (authedWs,data) => {
    switch(data.type){
        //this thing has nothing to do wiht database for now all chats when connected will be delieverd by default
        case "delieverd" : {
            sendMessageToUser(authedWs.user.username,data.to,data.payload);
            break;
        }

        case "read" : {
            await Message.findByIdAndUpdate(data.messageId,{
                $addToSet : {
                    readBy : data.userId,
                    readAt : Date.now()
                }
            });

            const participants =await Chat.findById(data.chatId).populate("participants");
            const users = new Set();
            for(const user of users){
                if(user.username != authedWs.user.username){
                    users.add(user.username);
                }
            }
            sendMessageToUsersSet(users,data.payload);
            break;
        }

        default : {
            authedWs.send(JSON.stringify({
                type : "typingTypeError",
                payload : {message : "no such  readReciept type exists",typeSent : data.type}
            }))
            break;
        }
    }
}

export default readReceiptsEvent;