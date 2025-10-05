const mongoose = require('mongoose')


const UserSchema = new mongoose.Schema({
  firstName:{ type: String, required: true, minLength:3, maxLength:20},
  lastName:{ type: String, required: true, minLength:3, maxLength:20},
  email:{type:String, required:true, unique:true} ,
  password:{ type: String,  required: true, minLength:6, maxLength:50 }
  
},{timestamps:true})

const AccountSchema = new mongoose.Schema({
 userId:{
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
  required: true
 },
 balance:{
  type:Number,
  required:true,
  default:0
 }
},{timestamps:true})
const User = mongoose.model("User",UserSchema)
const Account = mongoose.model("Account",AccountSchema)

module.exports = {User,Account}