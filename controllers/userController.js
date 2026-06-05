import { User } from "../models/userModel.js";
import { Task } from "../models/taskModel.js";


class UserController {
    async createUser (req, res, next) {
        try {
            const {name, email} = req.body;

            if(!name || !email) {
                return res.status(400).json({
                    success: false,
                    message: "Name and Email required"
                });
            }

            const existingUser = await User.findOne({ email });

            if(existingUser){
                return res.status(400).json({
                    success: false,
                    message: "Email already exists"
                });
            }

            const user = await User.create({ name, email})

            res.status(200).json({
                success: true,
                message: "User created Succesfully",
                data: user
            })
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    async getUser (req, res, next) {
        try {
            const users = await User.find();

            if(!user || users.length === 0){
                res.status(404).json({
                    success: false,
                    message: "user not found"
                })
            }

            res.status(200).json({
                success: true,
                count: users.length,
                data: users
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async getUserTasks (req, res, next) {
        try {
            const user = await User.findById(req.params.id);

            if (!user) {
                return res.status(404).json({
                    success: false,
                    message: "user not found"
                });
            }

            const tasks = await Task.find({
                userId: req.params.id
            });

            res.status(200).json({
                success: true,
                message: "user tasks fetch successfully",
                data: tasks
            });
            
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }
}

export default new UserController();