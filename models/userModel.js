// const req = require("express/lib/request");
const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
    username:{
        type:String,
        required :[true,"add theuser name"],
    },
    email:{
        type:String,
        required:[true , "enter gmail"],
        unique: [true,"email already exits"],
    },
    password:{
        type:String,
        required:[true,"enter your password"],
    },
},
{
    timestamp:true,
}
);

module.exports = mongoose.model("User",userSchema);