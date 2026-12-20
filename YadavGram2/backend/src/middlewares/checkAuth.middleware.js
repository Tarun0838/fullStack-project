import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export const checkAuth = async (req , res, next ) => {
    try {
        const token = req.cookies.token;
        if(!token){
            return res.status(400).json({message: "Token Not found! "});
        }

        const decodedToken = jwt.verify(token , process.env.JWT_SECRET);

        const user = await User.findById(decodedToken.userId).select("-password");
        req.userId = user._id;

        next();
    } catch (error) {
        return res.status(400).json({message: `Error in check Auth middleware ${error}`});
    }
}