import { Injectable } from '@nestjs/common';

@Injectable()
export class TasksService {
  private tasks = this.generateTasks();

  private generateTasks() {
    return Array.from({ length: 50 }, (_, i) => ({
      id: i + 1,
      title: `Task #${i + 1}`,
    }));
  }

  getTasks(search?: string) {
    if (!search) {
      return this.tasks;
    }

    const lowered = search.toLowerCase();
    return this.tasks.filter((t) => t.title.toLowerCase().includes(lowered));
  }

  deleteTask(taskId: number) {
    this.tasks = this.tasks.filter((task) => task.id !== taskId);
    return { success: true };
  }
}
