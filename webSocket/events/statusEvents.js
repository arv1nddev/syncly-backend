import broadcastToAllExceptThisUser from "../helperFunctions/broadcastToAllExceptThisUser.js";

export const statusEvent = (authedWs,data) => {
    const username = authedWs.user.username;
    switch(data.type){
        case "userOnline" : {
            const payload = {
                event : "status",
                status : "userOnline",
                username
            };
            broadcastToAllExceptThisUser(username,payload);
            break;
        }
        case "userOffline" : {
            const payload = {
                event : "status",
                status : "userOffline",
                username
            };
            broadcastToAllExceptThisUser(username,payload);
            break;
        }
        default : {
            authedWs.send(JSON.stringify({
                type : "presenceTypeError",
                payload : {message : "no such  pressence type exists",typeSent : data.type}
            }))
            break;
        }
    }
}

export default statusEvent;