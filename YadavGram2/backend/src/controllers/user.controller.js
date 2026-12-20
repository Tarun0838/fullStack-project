import User from "../models/user.model.js";

export const currentUser = async (req , res ) =>{
    try {
        const userId = req.userId;

        const user = await User.findById({userId}).select("-password");
        if(!user){
            return res.status(400).json({message: "User Not found Please login!"})
        }
        return res.status(200).json({message: "user Found !", user})
    } catch (error) {
        return res.status(500).json({message: `Erro in curretUser controlller ${error}`})
    }
}