const router = require('express').Router();
const USER = require('../model');
const bcrypt = require('bcrypt');
const {generateToken} = require('../services/auth');
const emailValidate = require('../middlewares/emailValidate');

router.post('/register', emailValidate, async(req,res)=>{
    const {name,email,password,role} = req.body;

    if(!name || !email || !password){
        return res.status(400).json({status: false, message: "All fields are required"});
    }
    const user = await USER.findOne({email});
    if(user){
        return res.status(400).json({status: false, message: "Email already exists"});
    }

    const newUser = await USER.create({name,email,password,role});
    return res.status(201).json({status: true, message: "User registered successfully", data: newUser});
})

router.post('/login', async(req,res)=>{
    const {email,password} = req.body;
    if(!email || !password){
        return res.status(400).json({status: false, message: "All fields are required"});
    }

    const user = await USER.findOne({email});
    if(!user){
        return res.status(400).json({status: false, message: "Email does not exist"});
    }

    bcrypt.compare(password,user.password, function(err, result){
        if(err){
            return res.status(500).json({status: false, message: "Something went wrong"});
        }
        if(!result){
            return res.status(400).json({status: false, message: "Invalid password"});
        }
        const token = generateToken(user);
        res.cookie('token',token);
        return res.status(200).json({status: true, message: "Login successful", token});

    })


    
})

module.exports = router;