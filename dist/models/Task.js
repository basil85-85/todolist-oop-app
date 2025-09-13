"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Task = exports.TaskStatus = exports.TaskPriority = void 0;
const BaseModel_1 = require("./BaseModel");
var TaskPriority;
(function (TaskPriority) {
    TaskPriority["LOW"] = "low";
    TaskPriority["MEDIUM"] = "medium";
    TaskPriority["HIGH"] = "high";
    TaskPriority["URGENT"] = "urgent";
})(TaskPriority || (exports.TaskPriority = TaskPriority = {}));
var TaskStatus;
(function (TaskStatus) {
    TaskStatus["PENDING"] = "pending";
    TaskStatus["IN_PROGRESS"] = "in_progress";
    TaskStatus["COMPLETED"] = "completed";
    TaskStatus["CANCELLED"] = "cancelled";
})(TaskStatus || (exports.TaskStatus = TaskStatus = {}));
class Task extends BaseModel_1.BaseModel {
    constructor(title, description = '', priority = TaskPriority.MEDIUM) {
        super();
        this.title = title;
        this.description = description;
        this.priority = priority;
        this.status = TaskStatus.PENDING;
    }
    // Getters
    getTitle() { return this.title; }
    getDescription() { return this.description; }
    getPriority() { return this.priority; }
    getStatus() { return this.status; }
    getDueDate() { return this.dueDate; }
    getCreatedAt() { return this.createdAt; }
    getUpdatedAt() { return this.updatedAt; }
    // Setters
    setTitle(title) {
        this.title = title;
        this.updateTimestamp();
    }
    setDescription(description) {
        this.description = description;
        this.updateTimestamp();
    }
    setPriority(priority) {
        this.priority = priority;
        this.updateTimestamp();
    }
    setStatus(status) {
        this.status = status;
        this.updateTimestamp();
    }
    setDueDate(date) {
        this.dueDate = date;
        this.updateTimestamp();
    }
    validate() {
        return this.title.length > 0 && this.title.length <= 100;
    }
    toJSON() {
        return {
            _id: this._id,
            title: this.title,
            description: this.description,
            priority: this.priority,
            status: this.status,
            dueDate: this.dueDate,
            taskType: this.getTaskType(),
            urgency: this.calculateUrgency(),
            createdAt: this.createdAt,
            updatedAt: this.updatedAt
        };
    }
}
exports.Task = Task;
