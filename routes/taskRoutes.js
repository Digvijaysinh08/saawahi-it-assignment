import express from "express";
import taskController from "../controllers/taskController.js";

const router = express.Router();

router.post("/", taskController.createTask)

router.get("/", taskController.getTasks)

router.patch("/:id", taskController.updateTaskStatus)

router.delete("/:id", taskController.deleteTask)

export default router;