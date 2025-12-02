import mongoose from "mongoose";
const messageSchema = new mongoose.Schema({
    sender : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User',
        required : true
    },
    chat : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'Chat'
    },
    text : {
        type : String,
        trim : true
    },
    readStatus : [{
        readBy :{
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User'
        },
        readAt : {
            type : Date,
            default : Date.now
        }
    }],
    sentAt : {
        type : Date,
        default : Date.now
    },
});
const Message = mongoose.model("Message",messageSchema);
export default Message;