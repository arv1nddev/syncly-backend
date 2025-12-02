const errorMiddleware = (err,req,res,next) => {
    console.error("error cauht",err.message);
    res.status(err.statusCode  || 500).json({
        "success" : false,
        "message" : err.message
    })
};
export default errorMiddleware;