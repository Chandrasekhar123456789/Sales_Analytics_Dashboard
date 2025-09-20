const mongoose = require('mongoose')
const UserSchema = new mongoose.Schema({ name:String, email:{type:String,unique:true,required:true}, password:{type:String,required:true}, role:{type:String,enum:['admin','reporter','viewer'],default:'viewer'}, createdAt:{type:Date,default:Date.now} })
module.exports = mongoose.models.User || mongoose.model('User', UserSchema)
