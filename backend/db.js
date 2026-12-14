const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username :{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
    password:{
        type:String,
        required:true
    },
    firstName:{
        type:String,
        required:true,
        trim:true
    },
    lastName:{
        type:String,
        required:true,
        trim:true
    }
});

const accountScehma = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref : "User",
        required:true
    },
    balance:{
        type:Number,
        required:true,
        default:0
    }

})
const Account =mongoose.model("Account" , accountScehma);
const User = mongoose.model("User", userSchema);

module.exports = { User , Account };

