import { Task, TaskPriority, TaskStatus } from './Task';

export class WorkTask extends Task {
  private project: string;
  private assignee: string;
  private estimatedHours: number;

  constructor(title: string, description: string = '', priority: TaskPriority = TaskPriority.MEDIUM, 
              project: string = '', assignee: string = '', estimatedHours: number = 1) {
    super(title, description, priority);
    this.project = project;
    this.assignee = assignee;
    this.estimatedHours = estimatedHours;
  }

  getProject(): string { return this.project; }
  getAssignee(): string { return this.assignee; }
  getEstimatedHours(): number { return this.estimatedHours; }

  setProject(project: string): void {
    this.project = project;
    this.updateTimestamp();
  }

  setAssignee(assignee: string): void {
    this.assignee = assignee;
    this.updateTimestamp();
  }

  setEstimatedHours(hours: number): void {
    this.estimatedHours = hours;
    this.updateTimestamp();
  }

  complete(): void {
    this.setStatus(TaskStatus.COMPLETED);
    console.log(`Work task "${this.title}" completed by ${this.assignee}!`);
  }

  getTaskType(): string {
    return 'Work';
  }

  calculateUrgency(): number {
    let urgency = 0;
    
    // Priority weight (work tasks have higher base urgency)
    switch (this.priority) {
      case TaskPriority.LOW: urgency += 2; break;
      case TaskPriority.MEDIUM: urgency += 3; break;
      case TaskPriority.HIGH: urgency += 4; break;
      case TaskPriority.URGENT: urgency += 6; break;
    }

    // Due date weight
    if (this.dueDate) {
      const daysUntilDue = Math.ceil((this.dueDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
      if (daysUntilDue <= 0) urgency += 5;
      else if (daysUntilDue <= 1) urgency += 4;
      else if (daysUntilDue <= 3) urgency += 3;
      else if (daysUntilDue <= 7) urgency += 2;
    }

    // Estimated hours weight
    if (this.estimatedHours > 8) urgency += 2;
    else if (this.estimatedHours > 4) urgency += 1;

    return urgency;
  }

  toJSON(): object {
    return {
      ...super.toJSON(),
      project: this.project,
      assignee: this.assignee,
      estimatedHours: this.estimatedHours
    };
  }
}