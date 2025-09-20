const mongoose = require('mongoose')
const uri = process.env.MONGODB_URI
if (!uri) throw new Error('MONGODB_URI not set')
let cached = global._mongoose
if (!cached) cached = global._mongoose = { conn: null, promise: null }
async function dbConnect(){
  if (cached.conn) return cached.conn
  if (!cached.promise) cached.promise = mongoose.connect(uri).then(m=>m)
  cached.conn = await cached.promise
  return cached.conn
}
module.exports = dbConnect
