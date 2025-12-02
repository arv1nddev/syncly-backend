import mongoose from "mongoose";
const chatSchema = new mongoose.Schema({
    isGroup : {
        type : Boolean,
        default : false
    },
    chatName : {
        type : String,
        trim : true
    },
    participants : [{
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User'
    }],
    latestMessage : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'Message'
    },
    groupAdmins : [{
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User'
    }],
    createdAt : {
        type : Date,
        default : Date.now()
    },
    updatedAt : {
        type : Date,
        default : Date.now()
    }
});
const Chat = mongoose.model("Chat",chatSchema);
export default Chat;