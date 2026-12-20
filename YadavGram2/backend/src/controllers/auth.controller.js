import generateToken from '../config/token.js';
import User from '../models/user.model.js';
import bcrypt from 'bcryptjs'


export const signup = async (req, res) => {
    try {
        const { name, email, username, password } = req.body;

        if (!name || !email || !username || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const newUser = await User.findOne({ email })
        if (newUser) {
            return res.status(400).json({ message: "User Already exists with this email !" });
        }

        const checkUsername = await User.findOne({ username })
        if (checkUsername) {
            return res.status(400).json({ message: "Username is already exists try something New!" });
        }


        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            username,
            password: hashedPassword,

        })

        const token = generateToken(user._id);

        if (!token) {
            return res.status(400).json({ message: "token not generate yet !" });

        }

        res.cookie("token", token, {
            httpOnly: true,
            sameSite: "Strict",
            maxAge: 7 * 24 * 60 * 60 * 1000,
            secure: false
        })

        return res.status(201).json({
            message: "Account Created Successfully!",
            user
        })



    } catch (error) {
        return res.status(500).json({ message: `Internal server error : ${error}` })
    }
}

export const login = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username ||  !password) {
            return res.status(400).json({ message: "All Fields are required! " })

        }
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(400).json({ message: "User Not Found ! " })
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
            return res.status(400).json({ message: "Invalid Password ! " })
        }
        const token = generateToken(user._id);
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "Strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })
        return res.status(200).json({ message: "User logged In Successfully! ", user })

    } catch (error) {
        return res.status(500).json({ message: "Error in Login controller ! ", error})
    }
}

export const logout = async (req, res) =>{
    try {
        res.clearCookie("token", {
            httpOnly: true,
            sameSite: "Strict",
            secure: false,
            maxAge: 7*24*60*60*1000
        })
        return res.status(200).json({message: "User logout Successfully !"})
    } catch (error) {
        return res.status(500).json({message: `Error in logout controller ${error.message}`})
    }
}