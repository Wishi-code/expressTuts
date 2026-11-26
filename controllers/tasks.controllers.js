const Task = require('../models/tasks.models');


const createTask = (req, res) => {
    const newTask = Task.createTask(req.body);

    res.status(201).json({
        message: "Task created successfully",
        task: newTask
    });
};


const getAllTasks = (req, res) => {
    const tasks = Task.getAllTasks();

    res.status(200).json(tasks);
};


const getTaskById = (req, res) => {
    const id = Number(req.params.id);

    const task = Task.getTaskById(id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    res.status(200).json(task);
};


const updateTask = (req, res) => {
    const id = Number(req.params.id);

    const updatedTask = Task.updateTask(id, req.body);

    if (!updatedTask) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    res.status(200).json({
        message: "Task updated successfully",
        task: updatedTask
    });
};

const deleteTask = (req, res) => {
    const id = Number(req.params.id);

    const deletedTask = Task.deleteTask(id);

    if (!deletedTask) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    res.status(200).json({
        message: "Task deleted successfully",
        task: deletedTask
    });
};


module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask
};