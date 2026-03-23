import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { TasksModule } from './tasks/tasks.module';
import { ProfileModule } from './profile/profile.module';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module';
import { KanbanModule } from './kanban/kanban.module';

@Module({
  imports: [TasksModule, ProfileModule, PrismaModule, KanbanModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
