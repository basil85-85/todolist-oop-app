"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PersonalTask = void 0;
const Task_1 = require("./Task");
class PersonalTask extends Task_1.Task {
    constructor(title, description = '', priority = Task_1.TaskPriority.MEDIUM, category = 'general') {
        super(title, description, priority);
        this.category = category;
        this.isPrivate = true;
    }
    getCategory() { return this.category; }
    getIsPrivate() { return this.isPrivate; }
    setCategory(category) {
        this.category = category;
        this.updateTimestamp();
    }
    setIsPrivate(isPrivate) {
        this.isPrivate = isPrivate;
        this.updateTimestamp();
    }
    complete() {
        this.setStatus(Task_1.TaskStatus.COMPLETED);
        console.log(`Personal task "${this.title}" completed!`);
    }
    getTaskType() {
        return 'Personal';
    }
    calculateUrgency() {
        let urgency = 0;
        // Priority weight
        switch (this.priority) {
            case Task_1.TaskPriority.LOW:
                urgency += 1;
                break;
            case Task_1.TaskPriority.MEDIUM:
                urgency += 2;
                break;
            case Task_1.TaskPriority.HIGH:
                urgency += 3;
                break;
            case Task_1.TaskPriority.URGENT:
                urgency += 5;
                break;
        }
        // Due date weight
        if (this.dueDate) {
            const daysUntilDue = Math.ceil((this.dueDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
            if (daysUntilDue <= 1)
                urgency += 3;
            else if (daysUntilDue <= 3)
                urgency += 2;
            else if (daysUntilDue <= 7)
                urgency += 1;
        }
        return urgency;
    }
    toJSON() {
        return {
            ...super.toJSON(),
            category: this.category,
            isPrivate: this.isPrivate
        };
    }
}
exports.PersonalTask = PersonalTask;
