import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        username: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true
        },
        password: {
            type: String,
            trim: true,
            required: true,

        },
        profileImage: {
            type: String,
            default: " "
        },
        followers: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User"
            }
        ],
        following: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User"
            }
        ],
        posts: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Post"
            }
        ],
        saved: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Post"
            }
        ],
        reels: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Reel"
            }
        ],
        story: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Story"
        }



    }, { timestamps: true });

const User = mongoose.model("User", userSchema);
export default User;