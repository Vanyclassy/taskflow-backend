import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { TasksModule } from './tasks/tasks.module';
import { ProfileModule } from './profile/profile.module';
import { AppService } from './app.service.js';

@Module({
  imports: [TasksModule, ProfileModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
