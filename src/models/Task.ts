import { BaseModel } from './BaseModel';

export enum TaskPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent'
}

export enum TaskStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}

export abstract class Task extends BaseModel {
  protected title: string;
  protected description: string;
  protected priority: TaskPriority;
  protected status: TaskStatus;
  protected dueDate?: Date;

  constructor(title: string, description: string = '', priority: TaskPriority = TaskPriority.MEDIUM) {
    super();
    this.title = title;
    this.description = description;
    this.priority = priority;
    this.status = TaskStatus.PENDING;
  }

  // Getters
  getTitle(): string { return this.title; }
  getDescription(): string { return this.description; }
  getPriority(): TaskPriority { return this.priority; }
  getStatus(): TaskStatus { return this.status; }
  getDueDate(): Date | undefined { return this.dueDate; }
  getCreatedAt(): Date { return this.createdAt; }
  getUpdatedAt(): Date { return this.updatedAt; }

  // Setters
  setTitle(title: string): void {
    this.title = title;
    this.updateTimestamp();
  }

  setDescription(description: string): void {
    this.description = description;
    this.updateTimestamp();
  }

  setPriority(priority: TaskPriority): void {
    this.priority = priority;
    this.updateTimestamp();
  }

  setStatus(status: TaskStatus): void {
    this.status = status;
    this.updateTimestamp();
  }

  setDueDate(date: Date): void {
    this.dueDate = date;
    this.updateTimestamp();
  }

  // Abstract methods for polymorphism
  abstract complete(): void;
  abstract getTaskType(): string;
  abstract calculateUrgency(): number;

  validate(): boolean {
    return this.title.length > 0 && this.title.length <= 100;
  }

  toJSON(): object {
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