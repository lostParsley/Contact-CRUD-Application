const asyncHandler = require("express-async-handler");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

const registeruser = asyncHandler(async (req,res) =>{
    const {username,email,password} = req.body;
    if(!username || !email || !password)
    {
        res.status(400);
        throw new Error("All fields are mandotary");
    }
    const userAvail = await User.findOne({email});
    if(userAvail)
    {
        res.status(400);
        throw new Error("already exits");
    }

    const hashedPassword = await bcrypt.hash(password,10);
    console.log("hashed Password is:", hashedPassword);
    const user = await User.create({
        username,
        email,
        password : hashedPassword,
    });
    console.log(`User Created${user}`);
    if(user)
        res.status(201).json({_id: user.id,email:user.email});
    else {
        res.status(400);
        console.log("user data is not valid");
    }
    res.json({message:"Register yourself"});
});
const loginuser = asyncHandler(async (req,res) =>{
    const {email,password}= req.body;
    if(!email || !password)
    {
        res.status(400);
        throw new Error("All fireldsare mandotary");
    }
    const user= await User.findOne({email});
    if(user && (await bcrypt.compare(password,user.password))){
        const accesstoken = jwt.sign({
            user : {
                username : user.userAvail,
                email:user.email,
                id : user.id,
            },
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn : ("20m"),
        }
    );
        res.json({accesstoken});
    }
    else 
    {
        res.status(400);
        throw new Error("wrong credentials");
    }
    res.json({message:"login yourself"});
});
const currentuser = asyncHandler(async (req,res) =>{
    res.json(req.user);
});

module.exports = {registeruser , loginuser,currentuser};