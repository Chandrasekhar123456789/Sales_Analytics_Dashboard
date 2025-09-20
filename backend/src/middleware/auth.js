const jwt = require('jsonwebtoken')
const User = require('../models/User')
const secret = process.env.JWT_SECRET || 'secret123'
async function authenticate(req,res,next){
  const auth = req.headers.authorization
  if (!auth || !auth.startsWith('Bearer ')) return res.status(401).json({error:'No token'})
  const token = auth.split(' ')[1]
  try {
    const payload = jwt.verify(token, secret)
    const user = await User.findById(payload.id).lean()
    if (!user) return res.status(401).json({error:'Invalid token'})
    req.user = { id:user._id, role:user.role, email:user.email, name:user.name }
    next()
  } catch(e){ return res.status(401).json({ error: 'Invalid token' }) }
}
function authorize(allowedRoles=[]){ return (req,res,next)=>{ if(!req.user) return res.status(401).json({error:'Not authenticated'}); if(allowedRoles.length===0) return next(); if(allowedRoles.includes(req.user.role)) return next(); return res.status(403).json({error:'Forbidden'}) } }
module.exports={ authenticate, authorize }
