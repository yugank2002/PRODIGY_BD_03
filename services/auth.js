const jwt = require('jsonwebtoken');
const secretKey = "ProdigyInfotechInternship";


const generateToken = (user)=>{
    const payload={
        name:user.name,
        email:user.email,
        role:user.role
    }
    const token = jwt.sign(payload,secretKey);
    return token;
}

const verifyToken = (token)=>{
    const user = jwt.verify(token,secretKey);
    return user;
}

module.exports = {generateToken, verifyToken};