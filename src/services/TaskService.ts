import { Task, TaskPriority, TaskStatus } from '../models/Task';
import { PersonalTask } from '../models/PersonalTask';
import { WorkTask } from '../models/WorkTask';
import { TaskModel, ITaskDocument } from '../database/schemas';

export interface TaskFilter {
  status?: TaskStatus;
  priority?: TaskPriority;
  taskType?: string;
  project?: string;
}

export class TaskService {
  private tasks: Task[] = [];

  // Factory method for creating different types of tasks
  createTask(type: 'personal' | 'work', title: string, description: string = '', 
             priority: TaskPriority = TaskPriority.MEDIUM, additionalData: any = {}): Task {
    let task: Task;

    switch (type) {
      case 'personal':
        task = new PersonalTask(title, description, priority, additionalData.category);
        if (additionalData.isPrivate !== undefined) {
          (task as PersonalTask).setIsPrivate(additionalData.isPrivate);
        }
        break;
      case 'work':
        task = new WorkTask(title, description, priority, 
                           additionalData.project, additionalData.assignee, additionalData.estimatedHours);
        break;
      default:
        throw new Error(`Unknown task type: ${type}`);
    }

    if (additionalData.dueDate) {
      task.setDueDate(new Date(additionalData.dueDate));
    }

    return task;
  }

  async saveTask(task: Task): Promise<string> {
    if (!task.validate()) {
      throw new Error('Task validation failed');
    }

    const taskData = task.toJSON();
    const mongoTask = new TaskModel(taskData);
    const saved = await mongoTask.save();
    
    // Update task with MongoDB _id
    (task as any)._id = saved._id.toString();
    
    return saved._id.toString();
  }

  async getAllTasks(): Promise<Task[]> {
    const mongoTasks = await TaskModel.find().sort({ updatedAt: -1 });
    return mongoTasks.map(doc => this.convertDocumentToTask(doc));
  }

  async getTaskById(id: string): Promise<Task | null> {
    const doc = await TaskModel.findById(id);
    return doc ? this.convertDocumentToTask(doc) : null;
  }

  async updateTask(id: string, updates: any): Promise<Task | null> {
    const doc = await TaskModel.findByIdAndUpdate(id, updates, { new: true });
    return doc ? this.convertDocumentToTask(doc) : null;
  }

  async deleteTask(id: string): Promise<boolean> {
    const result = await TaskModel.findByIdAndDelete(id);
    return !!result;
  }

  async getFilteredTasks(filter: TaskFilter): Promise<Task[]> {
    const mongoFilter: any = {};
    
    if (filter.status) mongoFilter.status = filter.status;
    if (filter.priority) mongoFilter.priority = filter.priority;
    if (filter.taskType) mongoFilter.taskType = filter.taskType;
    if (filter.project) mongoFilter.project = filter.project;

    const docs = await TaskModel.find(mongoFilter).sort({ updatedAt: -1 });
    return docs.map(doc => this.convertDocumentToTask(doc));
  }

  // Polymorphic method - works with any Task type
  async completeTask(id: string): Promise<boolean> {
    const task = await this.getTaskById(id);
    if (!task) return false;

    task.complete(); // Polymorphic call - different behavior for PersonalTask vs WorkTask
    await this.updateTask(id, { status: TaskStatus.COMPLETED, updatedAt: new Date() });
    return true;
  }

  // Method demonstrating polymorphism
  async getTasksByUrgency(): Promise<Task[]> {
    const tasks = await this.getAllTasks();
    return tasks.sort((a, b) => b.calculateUrgency() - a.calculateUrgency());
  }

  private convertDocumentToTask(doc: ITaskDocument): Task {
    let task: Task;

    if (doc.taskType === 'Personal') {
      task = new PersonalTask(doc.title, doc.description, doc.priority as TaskPriority, doc.category);
      if (doc.isPrivate !== undefined) {
        (task as PersonalTask).setIsPrivate(doc.isPrivate);
      }
    } else {
      task = new WorkTask(doc.title, doc.description, doc.priority as TaskPriority,
                         doc.project, doc.assignee, doc.estimatedHours);
    }

    // Set common properties
    (task as any)._id = doc._id.toString();
    task.setStatus(doc.status as TaskStatus);
    if (doc.dueDate) task.setDueDate(doc.dueDate);
    
    return task;
  }
}