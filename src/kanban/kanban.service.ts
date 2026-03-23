import { Injectable } from '@nestjs/common';
import { TasksService } from '../tasks/tasks.service';

@Injectable()
export class KanbanService {
  private columns = [
    { id: 1, title: 'Todo' },
    { id: 2, title: 'In Progress' },
    { id: 3, title: 'Done' },
  ];

  constructor(private tasksService: TasksService) {}

  getBoard() {
    const tasks = this.tasksService.getAll();

    return this.columns.map((col) => ({
      ...col,
      tasks: tasks.filter((t) => t.columnId === col.id),
    }));
  }

  moveTask(taskId: number, columnId: number) {
    return this.tasksService.updateTask(taskId, { columnId });
  }

  createTask(columnId: number, title: string) {
    return this.tasksService.createTask(title, columnId);
  }

  updateTask(taskId: number, title: string) {
    return this.tasksService.updateTask(taskId, { title });
  }

  deleteTask(taskId: number) {
    return this.tasksService.deleteTask(taskId);
  }
}
