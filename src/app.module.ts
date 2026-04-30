import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { HealthService } from './health.service';
import { TasksController } from './tasks/tasks.controller';

@Module({
  imports: [],
  controllers: [AppController, TasksController],
  providers: [HealthService],
})
export class AppModule { }
