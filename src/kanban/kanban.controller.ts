import {
  Controller,
  Get,
  Patch,
  Post,
  Delete,
  Body,
  Param,
} from '@nestjs/common';
import { KanbanService } from './kanban.service';

@Controller('kanban')
export class KanbanController {
  constructor(private kanbanService: KanbanService) {}

  @Get()
  getBoard() {
    return this.kanbanService.getBoard();
  }

  @Patch('move/:taskId')
  moveTask(
    @Param('taskId') taskId: string,
    @Body() body: { columnId: number },
  ) {
    return this.kanbanService.moveTask(Number(taskId), body.columnId);
  }

  @Post()
  createTask(@Body() body: { columnId: number; title: string }) {
    return this.kanbanService.createTask(body.columnId, body.title);
  }

  @Patch(':taskId')
  updateTask(@Param('taskId') taskId: string, @Body() body: { title: string }) {
    return this.kanbanService.updateTask(Number(taskId), body.title);
  }

  @Delete(':taskId')
  deleteTask(@Param('taskId') taskId: string) {
    return this.kanbanService.deleteTask(Number(taskId));
  }
}
