import Chat from "../models/chatModel.js";

const checkChatAccess = async(req,res,next) =>{
    try{
        const {chatId} = req.params;
        if(!chatId){
            return res.json({"message" : "chatid required"});
        }
        const chat = await Chat.findById(chatId).select("participants");
        if(!chat){
            return res.json({"message" : "chatnot found"});
        }
        const isParticipant = chat.participants.some(
            (participant) => participant.toString() === req.user._id.toString()
        )
        if(!isParticipant){
            return res.json({"message" : "you are not supposed to acces this chat"})
        }
        req.chat=chat;
        next();
    }catch(e){
        console.error(e);
        res.json({"message" : "unable to check chat access"});
    }
}
export default checkChatAccess;