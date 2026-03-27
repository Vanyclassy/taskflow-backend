import { Injectable, NotFoundException } from '@nestjs/common';
import { TaskStatus } from './constants/task-status.enum';
import { TaskDTO } from './task.interface';
import { CreateTaskDto, UpdateTaskDto } from './task.dto';
import { TaskPriority } from './constants/task-priority.enum';

@Injectable()
export class TasksService {
  private columns = [
    { id: 1, title: 'Todo', status: TaskStatus.TODO },
    { id: 2, title: 'In Progress', status: TaskStatus.IN_PROGRESS },
    { id: 3, title: 'Done', status: TaskStatus.DONE },
  ];

  private tasks: TaskDTO[] = [];

  getTasks(search?: string): TaskDTO[] {
    if (!search) return this.tasks;
    const lowered = search.toLowerCase();
    return this.tasks.filter((t) => t.title.toLowerCase().includes(lowered));
  }

  getTask(id: number): TaskDTO {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) throw new NotFoundException('Task not found');
    return task;
  }

  updateTask(id: number, dto: UpdateTaskDto): TaskDTO {
    const taskIndex = this.tasks.findIndex((t) => t.id === id);
    if (taskIndex === -1) throw new NotFoundException('Task not found');

    const currentTask = this.tasks[taskIndex];

    if (dto.columnId && !dto.status) {
      const col = this.columns.find((c) => c.id === dto.columnId);
      if (col) dto.status = col.status;
    } else if (dto.status && !dto.columnId) {
      const col = this.columns.find((c) => c.status === dto.status);
      if (col) dto.columnId = col.id;
    }

    const updatedTask: TaskDTO = {
      ...currentTask,
      ...dto,
      updatedAt: new Date(),
    };

    this.tasks[taskIndex] = updatedTask;
    return updatedTask;
  }

  createTask(dto: CreateTaskDto): TaskDTO {
    const column = this.columns.find((c) => c.id === dto.columnId);

    const newTask: TaskDTO = {
      id: Date.now(),
      title: dto.title,
      description: dto.description ?? '',
      columnId: dto.columnId,
      status: column ? column.status : TaskStatus.TODO,
      priority: dto.priority ?? TaskPriority.MEDIUM,
      tags: dto.tags ?? [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.tasks.push(newTask);
    return newTask;
  }

  deleteTasks(ids: number[]) {
    this.tasks = this.tasks.filter((task) => !ids.includes(task.id));
    return { success: true };
  }

  getBoard() {
    return this.columns.map((col) => ({
      ...col,
      tasks: this.tasks.filter((t) => t.columnId === col.id),
    }));
  }
}
