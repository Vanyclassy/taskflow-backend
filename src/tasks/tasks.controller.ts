import { Controller, Get, Delete, Query, Body } from '@nestjs/common';
import { TasksService } from './tasks.service';

@Controller('tasks')
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Get()
  getTasks(@Query('search') search?: string) {
    return this.tasksService.getTasks(search);
  }

  @Get()
  getTask(@Query('id') id: number) {
    return this.tasksService.getTask(id);
  }

  @Delete()
  deleteTasks(@Body('ids') ids: number[]) {
    return this.tasksService.deleteTasks(ids);
  }
}
