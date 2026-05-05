import { Injectable } from '@nestjs/common';
import { TasksRepository } from '../../repositories/tasks-repository';
import { TaskStatus } from '../../tasks/task-status';

@Injectable()
export class GetKanbanUseCaseService {
  constructor(private readonly tasksRepository: TasksRepository) { }

  async execute() {
    // This is where you would implement the logic to get the kanban board data
    // For example, you might fetch all tasks and group them by status
    const tasks = await this.tasksRepository.findMany({});

    const kanbanBoard = {};

    for (const status of Object.values(TaskStatus)) {
      kanbanBoard[status.toString()] = [];
    }

    tasks.forEach((task) => {
      kanbanBoard[task.status].push(task);
    });

    return kanbanBoard;
  }
}
