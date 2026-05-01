import { Injectable } from '@nestjs/common';
import { TasksRepository } from '../repositories/tasks-repository';

@Injectable()
export class GetKanbanUseCaseService {
    constructor(private readonly tasksRepository: TasksRepository) { }

    async execute() {
        // This is where you would implement the logic to get the kanban board data
        // For example, you might fetch all tasks and group them by status
        const tasks = await this.tasksRepository.findMany({});

        const kanbanBoard = {};

        tasks.forEach(task => {
            if (!kanbanBoard[task.status]) {
                kanbanBoard[task.status] = [];
            }
            kanbanBoard[task.status].push(task);
        });

        return kanbanBoard;
    }
}
