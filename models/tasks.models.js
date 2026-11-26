const tasks = require("../config/db");


const createTask = (taskData) => {
    const newTask = {
        id: Date.now(),
        ...taskData
    };

    tasks.push(newTask);

    return newTask;
};

const getAllTasks = () => {
    return tasks;
};


const getTaskById = (id) => {
    const task = tasks.find(task => task.id === id);

    return task;
};


const updateTask = (id, taskData) => {
    const task = tasks.find(task => task.id === id);

    if (!task) {
        return null;
    }

    Object.assign(task, taskData);

    return task;
};


const deleteTask = (id) => {
    const taskIndex = tasks.findIndex(task => task.id === id);

    if (taskIndex === -1) {
        return null;
    }

    return tasks.splice(taskIndex, 1)[0];
};


module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask
};