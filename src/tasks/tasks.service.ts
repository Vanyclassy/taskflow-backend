import { Injectable, NotFoundException } from '@nestjs/common';

export type TaskStatus = 'todo' | 'inProgress' | 'done';

export interface Task {
  id: number;
  title: string;
  columnId: number;
  status: TaskStatus;
}

@Injectable()
export class TasksService {
  private columns = [
    { id: 1, title: 'Todo', status: 'todo' as TaskStatus },
    { id: 2, title: 'In Progress', status: 'inProgress' as TaskStatus },
    { id: 3, title: 'Done', status: 'done' as TaskStatus },
  ];

  private tasks: Task[] = [];

  getTasks(search?: string) {
    if (!search) return this.tasks;
    const lowered = search.toLowerCase();
    return this.tasks.filter((t) => t.title.toLowerCase().includes(lowered));
  }

  getTask(id: number) {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) throw new NotFoundException('Task not found');
    return task;
  }

  updateTask(
    id: number,
    data: Partial<{ title: string; columnId: number; status: TaskStatus }>,
  ) {
    const task = this.getTask(id);

    if (data.columnId && !data.status) {
      const col = this.columns.find((c) => c.id === data.columnId);
      if (col) data.status = col.status;
    } else if (data.status && !data.columnId) {
      const col = this.columns.find((c) => c.status === data.status);
      if (col) data.columnId = col.id;
    }

    Object.assign(task, data);
    return task;
  }

  createTask(columnId: number, title: string) {
    const column = this.columns.find((c) => c.id === columnId);
    const status = column ? column.status : ('todo' as TaskStatus);

    const newTask: Task = {
      id: Date.now(),
      title,
      columnId,
      status,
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
