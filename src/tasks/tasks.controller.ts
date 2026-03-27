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
import { TasksService } from './tasks.service';
import { ApiOperation } from '@nestjs/swagger';
import { CreateTaskDto, UpdateTaskDto } from './task.dto';
import type { TaskDTO } from './task.interface';

@Controller('tasks')
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Get()
  @ApiOperation({ summary: 'Получить список задач' })
  getTasks(@Query('search') search?: string) {
    return this.tasksService.getTasks(search);
  }

  @Get('board')
  @ApiOperation({ summary: 'Получить доску задач' })
  getBoard() {
    return this.tasksService.getBoard();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить задачу по id' })
  getTask(@Param('id') id: string) {
    return this.tasksService.getTask(Number(id));
  }

  @Post()
  @ApiOperation({ summary: 'Создать новую задачу' })
  createTask(@Body() body: CreateTaskDto): TaskDTO {
    return this.tasksService.createTask(body);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Обновить существующую задачу' })
  updateTask(@Param('id') id: string, @Body() body: UpdateTaskDto): TaskDTO {
    return this.tasksService.updateTask(Number(id), body);
  }

  @Delete()
  @ApiOperation({ summary: 'Удалить задачу' })
  deleteTasks(@Body('ids') ids: number[]) {
    return this.tasksService.deleteTasks(ids);
  }
}
