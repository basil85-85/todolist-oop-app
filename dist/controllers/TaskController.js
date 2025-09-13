"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskController = void 0;
const TaskService_1 = require("../services/TaskService");
const Task_1 = require("../models/Task");
class TaskController {
    constructor() {
        this.taskService = new TaskService_1.TaskService();
    }
    async renderHome(req, res) {
        try {
            const tasks = await this.taskService.getAllTasks();
            const urgentTasks = await this.taskService.getTasksByUrgency();
            console.log(`task ${tasks}`);
            console.log(`urgentTasks ${urgentTasks}`);
            console.log(`TaskStatus ${Task_1.TaskStatus}`);
            console.log(`TaskPriority ${Task_1.TaskPriority}`);
            res.render('index', {
                tasks,
                urgentTasks: urgentTasks.slice(0, 5), // Top 5 urgent tasks
                TaskStatus: // Top 5 urgent tasks
                Task_1.TaskStatus,
                TaskPriority: Task_1.TaskPriority
            });
        }
        catch (error) {
            res.status(500).render('error', { error: 'Failed to load tasks' });
        }
    }
    async createTask(req, res) {
        try {
            console.log(`knwsjacbjbdsjbcjdbsx`);
            console.log(req.body);
            const { type, title, description, priority, dueDate, ...additionalData } = req.body;
            const task = this.taskService.createTask(type, title, description, priority, {
                ...additionalData,
                dueDate
            });
            await this.taskService.saveTask(task);
            res.redirect('/');
        }
        catch (error) {
            res.status(400).render('error', { error: 'Failed to create task' });
        }
    }
    async completeTask(req, res) {
        try {
            const { id } = req.params;
            await this.taskService.completeTask(id);
            res.redirect('/');
        }
        catch (error) {
            res.status(400).render('error', { error: 'Failed to complete task' });
        }
    }
    async deleteTask(req, res) {
        try {
            const { id } = req.params;
            await this.taskService.deleteTask(id);
            res.redirect('/');
        }
        catch (error) {
            res.status(400).render('error', { error: 'Failed to delete task' });
        }
    }
    async updateTask(req, res) {
        try {
            const { id } = req.params;
            const updates = req.body;
            await this.taskService.updateTask(id, updates);
            res.redirect('/');
        }
        catch (error) {
            res.status(400).render('error', { error: 'Failed to update task' });
        }
    }
    async filterTasks(req, res) {
        try {
            const filter = req.query;
            const tasks = await this.taskService.getFilteredTasks(filter);
            res.render('index', {
                tasks,
                urgentTasks: [],
                TaskStatus: Task_1.TaskStatus,
                TaskPriority: Task_1.TaskPriority,
                currentFilter: filter
            });
        }
        catch (error) {
            res.status(500).render('error', { error: 'Failed to filter tasks' });
        }
    }
}
exports.TaskController = TaskController;
