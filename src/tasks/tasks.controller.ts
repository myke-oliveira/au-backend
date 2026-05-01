import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { ChangeTaskStatusUseCaseService } from '../change-task-status-use-case/change-task-status-use-case.service';
import { CreateTasksUseCaseService } from '../create-tasks-use-case/create-tasks-use-case.service';
import { GetKanbanUseCaseService } from '../get-kanban-use-case/get-kanban-use-case.service';
import { GetTasksDashboardUseCaseService } from '../get-tasks-dashboard-use-case/get-tasks-dashboard-use-case.service';
import { CreateTaskDto } from './create-task.dto';
import { UpdateTaskDto } from './update-task.dto';

@Controller('tasks')
export class TasksController {
  constructor(
    private readonly createTasksUseCaseService: CreateTasksUseCaseService,
    private readonly getKanbanUseCaseService: GetKanbanUseCaseService,
    private readonly getTasksDashboardUseCaseService: GetTasksDashboardUseCaseService,
    private readonly changeTaskStatusUseCaseService: ChangeTaskStatusUseCaseService,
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
}
