import { Injectable } from '@nestjs/common';

@Injectable()
export class TasksService {
  private tasks = this.generateTasks();

  private generateTasks() {
    return Array.from({ length: 50 }, (_, i) => ({
      id: i + 1,
      title: `Task #${i + 1}`,
      columnId: 1, // 👈 по умолчанию Todo
    }));
  }

  getTasks(search?: string) {
    if (!search) return this.tasks;

    const lowered = search.toLowerCase();
    return this.tasks.filter((t) => t.title.toLowerCase().includes(lowered));
  }

  getTask(id: number) {
    return this.tasks.find((t) => t.id === id);
  }

  getAll() {
    return this.tasks;
  }

  updateTask(id: number, data: Partial<{ title: string; columnId: number }>) {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) return null;

    Object.assign(task, data);
    return task;
  }

  createTask(title: string, columnId: number) {
    const newTask = {
      id: Date.now(),
      title,
      columnId,
    };

    this.tasks.push(newTask);
    return newTask;
  }

  deleteTasks(ids: number[]) {
    const initialLength = this.tasks.length;
    this.tasks = this.tasks.filter((task) => !ids.includes(task.id));

    return {
      success: true,
      deletedCount: initialLength - this.tasks.length,
    };
  }
}
