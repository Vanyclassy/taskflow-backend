import {
  Controller,
  Get,
  Delete,
  Query,
  Body,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { TasksService, TaskStatus } from './tasks.service';

@Controller('tasks')
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Get()
  getTasks(@Query('search') search?: string) {
    return this.tasksService.getTasks(search);
  }

  @Get('board')
  getBoard() {
    return this.tasksService.getBoard();
  }

  @Get(':id')
  getTask(@Param('id') id: string) {
    return this.tasksService.getTask(Number(id));
  }

  @Post()
  createTask(@Body() body: { columnId: number; title: string }) {
    return this.tasksService.createTask(body.columnId, body.title);
  }

  @Patch(':id')
  updateTask(
    @Param('id') id: string,
    @Body()
    body: Partial<{ title: string; columnId: number; status: TaskStatus }>,
  ) {
    return this.tasksService.updateTask(Number(id), body);
  }

  @Delete()
  deleteTasks(@Body('ids') ids: number[]) {
    return this.tasksService.deleteTasks(ids);
  }
}
