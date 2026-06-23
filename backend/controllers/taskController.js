const Task = require("../models/Task");

//Create task
const createTask = async (req, res) => {
    try {

        const {
            title,
            description,
            status,
            priority
        } = req.body;

        const task = await Task.create({
            title,
            description,
            status,
            priority,
            assignedUser: req.user.id
        });

        res.status(201).json({
            message: "Task created successfully",
            task
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

//Get tasks
const getTasks = async (req, res) => {
    try {

        let tasks;

        if (req.user.role === "ADMIN") {

            tasks = await Task.find()
                .populate("assignedUser", "name email role");

        } else {

            tasks = await Task.find({
                assignedUser: req.user.id
            }).populate(
                "assignedUser",
                "name email role"
            );
        }

        res.status(200).json(tasks);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

//Update task
const updateTask = async (req, res) => {

    try {

        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        if (
            req.user.role !== "ADMIN" &&
            task.assignedUser.toString() !== req.user.id
        ) {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json({
            message: "Task updated successfully",
            task: updatedTask
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

//Delete task
const deleteTask = async (req, res) => {

    try {

        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        if (
            req.user.role !== "ADMIN" &&
            task.assignedUser.toString() !== req.user.id
        ) {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        await Task.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

module.exports = {
    createTask, getTasks, updateTask, deleteTask
};