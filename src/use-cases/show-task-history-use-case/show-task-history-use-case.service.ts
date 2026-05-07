import { Injectable } from '@nestjs/common';
import { TasksHistoriesRepository } from '../../repositories/tasks-histories-repositoy';
import { TasksRepository } from '../../repositories/tasks-repository';

@Injectable()
export class ShowTaskHistoryUseCaseService {
  constructor(
    private readonly tasksHistoriesRepository: TasksHistoriesRepository,
    private readonly tasksRepository: TasksRepository,
  ) {}

  async execute() {
    const tasksHistories = await this.tasksHistoriesRepository.findMany({});

    const tasksIdsSet = new Set(
      tasksHistories.map((tasksHistory) => tasksHistory.taskId),
    );

    const tasks = Array.from(tasksIdsSet).map(async (taskId) => {
      return await this.tasksRepository.findOne(taskId);
    });

    return Promise.all(tasks);
  }
}
