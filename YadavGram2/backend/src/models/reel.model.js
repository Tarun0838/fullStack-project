import mongoose from "mongoose";

const reelSchema = new mongoose.Schema({

    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    media: {
        type: String,
        required: true
    },
    caption: {
        type: String,
        trim: true
    },
    likes: [
        {
            types: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    ],
    comment: [
        {
            types: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    ]

}, { timestamps: true });


const Reel = mongoose.model("Reel", reelSchema);
export default Reel;