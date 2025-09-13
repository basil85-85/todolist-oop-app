"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskService = void 0;
const Task_1 = require("../models/Task");
const PersonalTask_1 = require("../models/PersonalTask");
const WorkTask_1 = require("../models/WorkTask");
const schemas_1 = require("../database/schemas");
class TaskService {
    constructor() {
        this.tasks = [];
    }
    // Factory method for creating different types of tasks
    createTask(type, title, description = '', priority = Task_1.TaskPriority.MEDIUM, additionalData = {}) {
        let task;
        switch (type) {
            case 'personal':
                task = new PersonalTask_1.PersonalTask(title, description, priority, additionalData.category);
                if (additionalData.isPrivate !== undefined) {
                    task.setIsPrivate(additionalData.isPrivate);
                }
                break;
            case 'work':
                task = new WorkTask_1.WorkTask(title, description, priority, additionalData.project, additionalData.assignee, additionalData.estimatedHours);
                break;
            default:
                throw new Error(`Unknown task type: ${type}`);
        }
        if (additionalData.dueDate) {
            task.setDueDate(new Date(additionalData.dueDate));
        }
        return task;
    }
    async saveTask(task) {
        if (!task.validate()) {
            throw new Error('Task validation failed');
        }
        const taskData = task.toJSON();
        const mongoTask = new schemas_1.TaskModel(taskData);
        const saved = await mongoTask.save();
        // Update task with MongoDB _id
        task._id = saved._id.toString();
        return saved._id.toString();
    }
    async getAllTasks() {
        const mongoTasks = await schemas_1.TaskModel.find().sort({ updatedAt: -1 });
        return mongoTasks.map(doc => this.convertDocumentToTask(doc));
    }
    async getTaskById(id) {
        const doc = await schemas_1.TaskModel.findById(id);
        return doc ? this.convertDocumentToTask(doc) : null;
    }
    async updateTask(id, updates) {
        const doc = await schemas_1.TaskModel.findByIdAndUpdate(id, updates, { new: true });
        return doc ? this.convertDocumentToTask(doc) : null;
    }
    async deleteTask(id) {
        const result = await schemas_1.TaskModel.findByIdAndDelete(id);
        return !!result;
    }
    async getFilteredTasks(filter) {
        const mongoFilter = {};
        if (filter.status)
            mongoFilter.status = filter.status;
        if (filter.priority)
            mongoFilter.priority = filter.priority;
        if (filter.taskType)
            mongoFilter.taskType = filter.taskType;
        if (filter.project)
            mongoFilter.project = filter.project;
        const docs = await schemas_1.TaskModel.find(mongoFilter).sort({ updatedAt: -1 });
        return docs.map(doc => this.convertDocumentToTask(doc));
    }
    // Polymorphic method - works with any Task type
    async completeTask(id) {
        const task = await this.getTaskById(id);
        if (!task)
            return false;
        task.complete(); // Polymorphic call - different behavior for PersonalTask vs WorkTask
        await this.updateTask(id, { status: Task_1.TaskStatus.COMPLETED, updatedAt: new Date() });
        return true;
    }
    // Method demonstrating polymorphism
    async getTasksByUrgency() {
        const tasks = await this.getAllTasks();
        return tasks.sort((a, b) => b.calculateUrgency() - a.calculateUrgency());
    }
    convertDocumentToTask(doc) {
        let task;
        if (doc.taskType === 'Personal') {
            task = new PersonalTask_1.PersonalTask(doc.title, doc.description, doc.priority, doc.category);
            if (doc.isPrivate !== undefined) {
                task.setIsPrivate(doc.isPrivate);
            }
        }
        else {
            task = new WorkTask_1.WorkTask(doc.title, doc.description, doc.priority, doc.project, doc.assignee, doc.estimatedHours);
        }
        // Set common properties
        task._id = doc._id.toString();
        task.setStatus(doc.status);
        if (doc.dueDate)
            task.setDueDate(doc.dueDate);
        return task;
    }
}
exports.TaskService = TaskService;
