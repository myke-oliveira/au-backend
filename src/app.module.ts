import { Module } from '@nestjs/common';
import { AppController } from './controllers/app.controller';
import { TasksController } from './controllers/tasks.controller';
import { PrismaClient } from './generated/prisma/client';
import { TasksHistoriesRepositoryPrisma } from './repositories/tasks-histories-repository-prisma';
import { TasksHistoriesRepository } from './repositories/tasks-histories-repositoy';
import { TasksRepository } from './repositories/tasks-repository';
import { TasksRepositoryPrisma } from './repositories/tasks-repository-prisma';
import { ChangeTaskStatusUseCaseService } from './use-cases/change-task-status-use-case/change-task-status-use-case.service';
import { CreateTasksUseCaseService } from './use-cases/create-tasks-use-case/create-tasks-use-case.service';
import { GetKanbanUseCaseService } from './use-cases/get-kanban-use-case/get-kanban-use-case.service';
import { GetTasksDashboardUseCaseService } from './use-cases/get-tasks-dashboard-use-case/get-tasks-dashboard-use-case.service';
import { HealthService } from './use-cases/health.service';
import { ShowTaskHistoryUseCaseService } from './use-cases/show-task-history-use-case/show-task-history-use-case.service';

@Module({
  imports: [],
  controllers: [AppController, TasksController],
  providers: [
    HealthService,
    CreateTasksUseCaseService,
    GetKanbanUseCaseService,
    {
      provide: TasksRepository,
      useClass: TasksRepositoryPrisma,
    },
    GetKanbanUseCaseService,
    GetTasksDashboardUseCaseService,
    ChangeTaskStatusUseCaseService,
    {
      provide: TasksHistoriesRepository,
      useClass: TasksHistoriesRepositoryPrisma,
    },
    ShowTaskHistoryUseCaseService,
    PrismaClient,
  ],
})
export class AppModule {}
