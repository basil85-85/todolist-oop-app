import { Task, TaskPriority, TaskStatus } from './Task';

export class PersonalTask extends Task {
  private category: string;
  private isPrivate: boolean;

  constructor(title: string, description: string = '', priority: TaskPriority = TaskPriority.MEDIUM, category: string = 'general') {
    super(title, description, priority);
    this.category = category;
    this.isPrivate = true;
  }

  getCategory(): string { return this.category; }
  getIsPrivate(): boolean { return this.isPrivate; }

  setCategory(category: string): void {
    this.category = category;
    this.updateTimestamp();
  }

  setIsPrivate(isPrivate: boolean): void {
    this.isPrivate = isPrivate;
    this.updateTimestamp();
  }

  complete(): void {
    this.setStatus(TaskStatus.COMPLETED);
    console.log(`Personal task "${this.title}" completed!`);
  }

  getTaskType(): string {
    return 'Personal';
  }

  calculateUrgency(): number {
    let urgency = 0;
    
    // Priority weight
    switch (this.priority) {
      case TaskPriority.LOW: urgency += 1; break;
      case TaskPriority.MEDIUM: urgency += 2; break;
      case TaskPriority.HIGH: urgency += 3; break;
      case TaskPriority.URGENT: urgency += 5; break;
    }

    // Due date weight
    if (this.dueDate) {
      const daysUntilDue = Math.ceil((this.dueDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
      if (daysUntilDue <= 1) urgency += 3;
      else if (daysUntilDue <= 3) urgency += 2;
      else if (daysUntilDue <= 7) urgency += 1;
    }

    return urgency;
  }

  toJSON(): object {
    return {
      ...super.toJSON(),
      category: this.category,
      isPrivate: this.isPrivate
    };
  }
}
