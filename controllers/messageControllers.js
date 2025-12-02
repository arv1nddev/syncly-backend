import Message from "../models/messageModel.js";
import Chat from "../models/chatModel.js";

export const sendMessage = async (req,res)=>{
    try{
        const {chatId} = req.params;
        const {text} = req.body;
        const message = await Message.create({
            sender : req.user._id,
            chat : chatId,
            text,
        });
        //updating latest message for this chat
        await Chat.findByIdAndUpdate(chatId,{latestMessage : message});

        const fullMessage = await Message.findById(message._id)
           .populate("sender","username")
           .populate("chat");

        res.json(fullMessage);
    }catch(e){
        console.error(e);
        res.json({"message" : "unable to send message"});
    }
};

export const getMessages = async (req,res)=>{
    try{
        const {chatId} = req.params;
        const messages = await Message.find({chat : chatId})
           .populate("sender","name")
           .populate("chat");
        res.json(messages);
    }catch(e){
        console.error(e);
        res.json({"message" : "unable to fetch messages"});
    }
}