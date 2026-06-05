import mongoose from "mongoose";
import { User } from "./userModel.js";

const taskSchema = new mongoose.Schema(
    {
        userId:{
            type: mongoose.Schema.Types.ObjectId,
            ref: User,
            require: true
        },
        title: {
            type: String,
            require: true
        },
        completed: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true
    }
)

export const Task = mongoose.model("tasks", taskSchema);