import mongoose, { Schema, Document } from 'mongoose';

export interface ITaskDocument extends Document {
  title: string;
  description: string;
  priority: string;
  status: string;
  dueDate?: Date;
  taskType: string;
  category?: string;
  isPrivate?: boolean;
  project?: string;
  assignee?: string;
  estimatedHours?: number;
  createdAt: Date;
  updatedAt: Date;
}

const TaskSchema: Schema = new Schema({
  title: { type: String, required: true, maxlength: 100 },
  description: { type: String, default: '' },
  priority: { type: String, enum: ['low', 'medium', 'high', 'urgent'], default: 'medium' },
  status: { type: String, enum: ['pending', 'in_progress', 'completed', 'cancelled'], default: 'pending' },
  dueDate: { type: Date },
  taskType: { type: String, enum: ['Personal', 'Work'], required: true },
  
  // Personal task fields
  category: { type: String },
  isPrivate: { type: Boolean },
  
  // Work task fields
  project: { type: String },
  assignee: { type: String },
  estimatedHours: { type: Number },
}, {
  timestamps: true
});

export const TaskModel = mongoose.model<ITaskDocument>('Task', TaskSchema);
