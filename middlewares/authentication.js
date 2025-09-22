const {verifyToken} = require("../services/auth");

const forLoggedInUsersOnly = (req,res,next)=>{
    const token = req.cookies?.token;
    
    if(!token){
        return res.status(401).json({status: false, message: "Access denied. Please log in."});
    }
    const user = verifyToken(token);
    req.user = user;
    next();
}

module.exports = {forLoggedInUsersOnly};