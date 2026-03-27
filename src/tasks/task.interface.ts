import { TaskPriority } from './constants/task-priority.enum';
import { TaskStatus } from './constants/task-status.enum';

export interface TaskDTO {
  id: number;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  columnId: number;
  createdAt: Date;
  updatedAt: Date;
  tags: string[];
}
