import user from '../models/userModel.js'
import bcrypt from 'bcrypt.js'
export const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body
        if (!name || !email || !password) {
            return res.status(400).json({ message:'all fields are required' })
        }

        const existingUser = await user.findOne({ email })
        if (existingUser) {
            return res.status(409).json({ message: 'User already exists' })
        }

        const hashedPassword = await bcrypt.hash(password, 10)
       await user.create({ name, email, password: hashedPassword })
        return res.status(201).json({ message: 'User registered successfully' })        
    } catch (error) {
        res.status(500).json({ message: "Internal server error" })
    }
}























































































 
