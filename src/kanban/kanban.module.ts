import { Module } from '@nestjs/common';
import { KanbanController } from './kanban.controller';
import { KanbanService } from './kanban.service';
import { TasksModule } from 'src/tasks/tasks.module';

@Module({
  controllers: [KanbanController],
  providers: [KanbanService],
  imports: [TasksModule],
})
export class KanbanModule {}
