const mongoose = require('mongoose')
const ItemSchema = new mongoose.Schema({ productId:{type:mongoose.Schema.Types.ObjectId,ref:'Product'}, quantity:Number, price:Number }, { _id:false })
const OrderSchema = new mongoose.Schema({ orderNumber:String, customerId:{type:mongoose.Schema.Types.ObjectId,ref:'Customer'}, items:[ItemSchema], totalAmount:Number, region:String, orderDate:Date, status:String, createdAt:{type:Date,default:Date.now} })
module.exports = mongoose.models.Order || mongoose.model('Order', OrderSchema)
