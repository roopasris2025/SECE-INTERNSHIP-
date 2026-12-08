
import express from 'express'
import dotenv from 'dotenv'
import { connectDB } from './config/connectDB.js'
import authRouters from './routes/authRouters.js'


dotenv.config()

const app = express()
app.use(express.json())

connectDB()
app.use('/api/auth', authRouters)

app.get('/', (req, res) => {
    res.send('this is main page')
})

const PORT = process.env.PORT || 8080

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})
