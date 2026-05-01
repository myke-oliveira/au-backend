import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { CreateTasksUseCaseService } from './create-tasks-use-case/create-tasks-use-case.service';
import { GetKanbanUseCaseService } from './get-kanban-use-case/get-kanban-use-case.service';
import { GetTasksDashboardUseCaseService } from './get-tasks-dashboard-use-case/get-tasks-dashboard-use-case.service';
import { HealthService } from './health.service';
import { TasksRepository } from './repositories/tasks-repository';
import { TasksRepositoryInMemory } from './repositories/tasks-repository-in-memory';
import { TasksController } from './tasks/tasks.controller';
import { UpdateTaskUseCaseService } from './update-task-use-case/update-task-use-case.service';

@Module({
  imports: [],
  controllers: [AppController, TasksController],
  providers: [
    HealthService,
    CreateTasksUseCaseService,
    GetKanbanUseCaseService,
    { provide: TasksRepository, useClass: TasksRepositoryInMemory },
    GetKanbanUseCaseService,
    GetTasksDashboardUseCaseService,
    UpdateTaskUseCaseService
  ],
})
export class AppModule { }
