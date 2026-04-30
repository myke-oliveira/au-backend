import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { CreateTasksUseCaseService } from './create-tasks-use-case/create-tasks-use-case.service';
import { HealthService } from './health.service';
import { TasksRepository } from './repositories/tasks-repository';
import { TasksRepositoryInMemory } from './repositories/tasks-repository-in-memory';
import { TasksController } from './tasks/tasks.controller';

@Module({
  imports: [],
  controllers: [AppController, TasksController],
  providers: [HealthService, CreateTasksUseCaseService, { provide: TasksRepository, useClass: TasksRepositoryInMemory }],
})
export class AppModule { }
