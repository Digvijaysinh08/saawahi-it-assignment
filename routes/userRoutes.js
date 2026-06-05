import express from "express";
import userController from "../controllers/userController.js";

const router = express.Router();

router.post("/", userController.createUser)

router.get("/", userController.getUser)

router.get("/:id", userController.getUserTasks)

export default router;