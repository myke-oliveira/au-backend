import { Controller, Get, Patch, Post } from '@nestjs/common';

@Controller('tasks')
export class TasksController {
    @Post()
    createTask() {
        return 'This action adds a new task';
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
