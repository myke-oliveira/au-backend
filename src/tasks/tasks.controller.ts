import { Body, Controller, Get, Patch, Post } from '@nestjs/common';
import { CreateTasksUseCaseService } from '../create-tasks-use-case/create-tasks-use-case.service';
import { CreateTaskDto } from './create-task.dto';

@Controller('tasks')
export class TasksController {
    constructor(private readonly createTasksUseCaseService: CreateTasksUseCaseService) { }
    @Post()
    createTask(@Body() { title, description }: CreateTaskDto) {
        return this.createTasksUseCaseService.execute({ title, description });
    }

    @Get('kanban')
    getKanbanBoard() {
        return 'This action returns the kanban board';
    }

    @Get('dashboard')
    getDashboard() {
        return 'This action returns the dashboard';
    }

    @Patch(':id')
    updateTask() {
        return 'This action updates a task';
    }
}
