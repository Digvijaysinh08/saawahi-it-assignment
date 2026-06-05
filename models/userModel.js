import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            require: true
        },
        email: {
            type: String,
            unique: true,
            require: true,
        }
    },
    {
        timestamps: true
    }
)

export const User = mongoose.model("users", userSchema);