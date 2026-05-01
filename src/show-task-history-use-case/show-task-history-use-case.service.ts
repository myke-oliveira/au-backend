import { Injectable } from '@nestjs/common';
import { TasksHistoriesRepository } from '../repositories/tasks-histories-repositoy';
import { TasksRepository } from '../repositories/tasks-repository';

@Injectable()
export class ShowTaskHistoryUseCaseService {
  constructor(
    private readonly tasksHistoriesRepository: TasksHistoriesRepository,
    private readonly tasksRepository: TasksRepository,
  ) {}

  async execute() {
    const tasksHistories = await this.tasksHistoriesRepository.findMany({});

    const tasks = tasksHistories.map(async (tasksHistory) => {
      return await this.tasksRepository.findOne(tasksHistory.taskId);
    });

    return Promise.all(tasks);
  }
}
