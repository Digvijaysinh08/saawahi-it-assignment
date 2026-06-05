import { User } from "../models/userModel.js";
import { Task } from "../models/taskModel.js";

class TaskController {
    async createTask (req, res, next) {
        try {
            const {title, userId} = req.body;

            if(!title || !userId){
                return res.status(400).json({
                    success: false,
                    message: "title and userId is required"
                });
            }

            const user = await User.findById(userId);

            if(!user){
                return res.status(404).json({
                    success: false,
                    message: "user not found"
                })
            }

            const  task  = await Task.create({title, userId});

            res.status(200).json({
                success: true,
                message: "Task created successfully",
                data:task   
            })
        } catch (error) {
            res.status(500).json({
                success: false,
                message: "error.message"
            })
        }
    }

    async getTasks (req,res,next) {
        try {
            const tasks = await Task.find().populate("userId", "name email");

            if(!tasks){
                res.status(404).json({
                success: false,
                message: "task not found"
            });
            }

            res.status(200).json({
                success: true,
                message: "task fetch successfully",
                data: tasks
            });

        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    async updateTaskStatus (req, res, next) {
        try {
            const task = await Task.findByIdAndUpdate(req.params.id, {completed:true}, {new:true});

            if(!task){
                res.status(404).json({
                success: false,
                message: "task not found"
            });
            }

            res.status(200).json({
                success: true,
                message: "task found successfully",
                data: task
            });

        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    async deleteTask (req, res)  {
        try {
            const task = await Task.findByIdAndDelete(req.params.id);

            if(!task){
                res.status(404).json({
                success: false,
                message: "task not found"
            });
            }

            res.status(200).json({
                success: true,
                message: "task deleted"
            });

        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
}

export default new TaskController();