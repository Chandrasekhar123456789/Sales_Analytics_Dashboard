require('dotenv').config()
const express = require('express')
const path = require('path')
const cors = require('cors')
const dbConnect = require('./src/config/db')
const authRoutes = require('./src/routes/auth')
const reportRoutes = require('./src/routes/reports')
const seedRoutes = require('./src/routes/seed')

const app = express()
app.use(express.json())
app.use(cors())

app.use('/api/auth', authRoutes)
app.use('/api/reports', reportRoutes)
app.use('/api/seed', seedRoutes)

// serve frontend static exported files
const publicPath = path.join(__dirname, 'public')
app.use(express.static(publicPath))
app.get('*', (req,res) => res.sendFile(path.join(publicPath, 'index.html')))

const PORT = process.env.PORT || 8080
dbConnect().then(()=> app.listen(PORT, ()=> console.log('Server started on', PORT))).catch(err=>{ console.error(err); process.exit(1) })
