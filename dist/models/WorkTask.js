"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkTask = void 0;
const Task_1 = require("./Task");
class WorkTask extends Task_1.Task {
    constructor(title, description = '', priority = Task_1.TaskPriority.MEDIUM, project = '', assignee = '', estimatedHours = 1) {
        super(title, description, priority);
        this.project = project;
        this.assignee = assignee;
        this.estimatedHours = estimatedHours;
    }
    getProject() { return this.project; }
    getAssignee() { return this.assignee; }
    getEstimatedHours() { return this.estimatedHours; }
    setProject(project) {
        this.project = project;
        this.updateTimestamp();
    }
    setAssignee(assignee) {
        this.assignee = assignee;
        this.updateTimestamp();
    }
    setEstimatedHours(hours) {
        this.estimatedHours = hours;
        this.updateTimestamp();
    }
    complete() {
        this.setStatus(Task_1.TaskStatus.COMPLETED);
        console.log(`Work task "${this.title}" completed by ${this.assignee}!`);
    }
    getTaskType() {
        return 'Work';
    }
    calculateUrgency() {
        let urgency = 0;
        // Priority weight (work tasks have higher base urgency)
        switch (this.priority) {
            case Task_1.TaskPriority.LOW:
                urgency += 2;
                break;
            case Task_1.TaskPriority.MEDIUM:
                urgency += 3;
                break;
            case Task_1.TaskPriority.HIGH:
                urgency += 4;
                break;
            case Task_1.TaskPriority.URGENT:
                urgency += 6;
                break;
        }
        // Due date weight
        if (this.dueDate) {
            const daysUntilDue = Math.ceil((this.dueDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
            if (daysUntilDue <= 0)
                urgency += 5;
            else if (daysUntilDue <= 1)
                urgency += 4;
            else if (daysUntilDue <= 3)
                urgency += 3;
            else if (daysUntilDue <= 7)
                urgency += 2;
        }
        // Estimated hours weight
        if (this.estimatedHours > 8)
            urgency += 2;
        else if (this.estimatedHours > 4)
            urgency += 1;
        return urgency;
    }
    toJSON() {
        return {
            ...super.toJSON(),
            project: this.project,
            assignee: this.assignee,
            estimatedHours: this.estimatedHours
        };
    }
}
exports.WorkTask = WorkTask;
