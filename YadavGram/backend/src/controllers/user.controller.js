import uploadOnCloudinary from "../config/cloudinary.js";
import { User } from "../models/user.model.js";



export const currentUser = async (req, res) => {
    try {
        // loggedIn usr ki user id lo
        const userId = req.userId;
        // ab user find karo
        const loggedInUser = await User.findById(userId).populate("posts reels").populate("following");
        if (!loggedInUser) {
            return res.status(400).json({ message: "user Not Found" });

        }
        // send response

        res.status(200).json({ success: true, loggedInUser, following: loggedInUser.following, message: "current user found successfully" })
    } catch (error) {
        console.error("error ", error.message);
        return res.status(500).json({ message: "Internal server error in currentUser " });
    }
}

export const suggestedUser = async (req, res) => {
    
    
    try {

        /**
         *  suggested user get karenge 
         * to uske liye aisa karenge ki sare logged in user ko show kar denge
         */
       const allUser = await  User.find({
        _id: { $ne: req.userId }
       }).select("-password")
       if(!allUser){
        return res.status(200).json({message: "No suggested User"})
       }
       return res.status(200).json(allUser)
    } catch (error) {
        console.error("error", error.message)
        res.status(500).josn({message: "Internal server error "})
    }
}

export const editProfile = async (req, res) => {
    try {
        // yah edit profile ka controlller likhenge jiski help se profile image edit karenge

        // sabse phele data lo
        const {name , username , bio , profession , gender} = req.body;

        // loggedInUser find karo
        const loggedInUser = await User.findById(req.userId).select("-password");

        if(!loggedInUser){
            return res.status(400).json({message: "user not found!"})
        }

        // check given username is equal with loggedInUsernamee

        const UserWithSameUsername = await User.findOne({username}).select("-password")

        if(UserWithSameUsername && UserWithSameUsername._id != req.userId){
            return res.status(400).json({message: "username already exist!"})
        }

        // upload the profile
        let profileImage;
        if(req.file){
           profileImage =  await uploadOnCloudinary(req.file.path)
        }
        
        // now edit the detail
        loggedInUser.name = name;
        loggedInUser.username = username;
        if(profileImage){
            loggedInUser.profileImage = profileImage
        }
        loggedInUser.bio = bio;
        loggedInUser.profession = profession;
        loggedInUser.gender = gender;


        await loggedInUser.save();

        return res.status(201).json(loggedInUser)
    } catch (error) {
         return res.status(500).json(`Internal server error: ${error.message}`)
    }
}

export const getProfile = async (req, res) => {
    try {
      

        const { username } = req.params;

     

        if(!username) {
            return res.status(400).json({message: "username is required!"})

        }

        const user = await User.findOne({username}).select("-password").populate("posts reels");
        
        if(!user){
            return res.status(400).json({message: "user not found!"})
        }

        return res.status(200).json(user);

    } catch (error) {
        return res.status(500).json(`Internal server error ${error.message}`)
    }
}

export const follow = async (req, res) => {
    try {
        /**
         * steps to follow 
         * step1 : get currentuserId and targetUserId
         * step2 : validate both id
         * step3 : check currentuserid != targetUserId
         * step4 : find currentUser and targetUser
         * step5 : check currentUser follow to targetUser or not
         *          if Yes => unfollow 
         *          if No => follow
         * step 6: save both user
         * sttep 7: return response
         */


        // step 1: getting current user id and targetuser id
        const currentUserId= req.userId;
        const {targetUserId} = req.params;

        // step 2 validate both id
        if(!currentUserId || !targetUserId){
            return res.status(400).json({message: "CurrentUser and TargerUser is required"})
        }

        // step 3 check currentUser must not be equal to targetuser
        if(currentUserId === targetUserId){
            return res.status(400).json({message: " you can't follow yourself"})
        }

        // step 4 find current user and target user
        const currentUser = await User.findById(currentUserId);
        const targetUser = await User.findById(targetUserId);

        // step 5 validate both user
        if(!currentUser || !targetUser){
            return res.status(400).json({message: "Current user and target user is required"})
        }
        const isFollowing = currentUser.following.includes(targetUserId);

        if(isFollowing){
            currentUser.following = currentUser.following.filter((id)=> id.toString() !== targetUserId.toString());

            targetUser.followers = targetUser.followers.filter((id) => id.toString() !== currentUserId.toString());

            await currentUser.save();
            await targetUser.save();

            return res.status(200).json({
                following: false,
                message: "Unfollow successfully"
            })
        }
        else{
            currentUser.following.push(targetUserId);
            targetUser.followers.push(currentUserId);

           await currentUser.save();
            await targetUser.save();

            return res.status(200).json({
                following: true,
                message: "follow successfully"
            })


        }

    } catch (error) {
         return res.status(500).json(`Internal server error in follow Controller ${error.message}`)
    }
}