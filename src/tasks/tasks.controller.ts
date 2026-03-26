import { Controller, Get, Delete, Param, Query } from '@nestjs/common';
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

  @Delete(':id')
  deleteTask(@Param('id') id: string) {
    return this.tasksService.deleteTask(Number(id));
  }
}
