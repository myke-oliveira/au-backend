import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { CreateTaskDto } from '../entities/create-task.dto';
import { UpdateTaskDto } from '../entities/update-task.dto';
import { ChangeTaskStatusUseCaseService } from '../use-cases/change-task-status-use-case/change-task-status-use-case.service';
import { CreateTasksUseCaseService } from '../use-cases/create-tasks-use-case/create-tasks-use-case.service';
import { GetKanbanUseCaseService } from '../use-cases/get-kanban-use-case/get-kanban-use-case.service';
import { GetTasksDashboardUseCaseService } from '../use-cases/get-tasks-dashboard-use-case/get-tasks-dashboard-use-case.service';
import { ShowTaskHistoryUseCaseService } from '../use-cases/show-task-history-use-case/show-task-history-use-case.service';

@Controller('tasks')
export class TasksController {
  constructor(
    private readonly createTasksUseCaseService: CreateTasksUseCaseService,
    private readonly getKanbanUseCaseService: GetKanbanUseCaseService,
    private readonly getTasksDashboardUseCaseService: GetTasksDashboardUseCaseService,
    private readonly changeTaskStatusUseCaseService: ChangeTaskStatusUseCaseService,
    private readonly showTaskHistoryUseCaseService: ShowTaskHistoryUseCaseService,
  ) { }
  @Post()
  createTask(@Body() { title, description }: CreateTaskDto) {
    return this.createTasksUseCaseService.execute({ title, description });
  }

  @Get('kanban')
  getKanbanBoard() {
    return this.getKanbanUseCaseService.execute();
  }

  @Get('dashboard')
  getDashboard() {
    return this.getTasksDashboardUseCaseService.execute();
  }

  @Patch(':id')
  updateTask(
    @Param('id') id: string,
    @Body() { title, description, status }: Partial<UpdateTaskDto>,
  ) {
    return this.changeTaskStatusUseCaseService.execute({
      id,
      title,
      description,
      status,
    });
  }

  @Get('history')
  getTaskHistory() {
    return this.showTaskHistoryUseCaseService.execute();
  }
}
