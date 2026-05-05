import { Injectable } from '@nestjs/common';
import { TasksRepository } from '../../repositories/tasks-repository';

@Injectable()
export class GetTasksDashboardUseCaseService {
  constructor(private readonly tasksRepository: TasksRepository) { }
  async execute() {
    const tasks = await this.tasksRepository.findMany({});
    const dashboard = {
      total: tasks.length,
      TODO: 0,
      IN_PROGRESS: 0,
      DONE: 0,
      concludedPercentage: 0,
    };

    tasks.forEach((task) => {
      if (task.status === 'TODO') {
        dashboard.TODO += 1;
      } else if (task.status === 'IN_PROGRESS') {
        dashboard.IN_PROGRESS += 1;
      } else if (task.status === 'DONE') {
        dashboard.DONE += 1;
      }
    });

    dashboard['concludedPercentage'] =
      dashboard.total > 0 ? (dashboard.DONE / dashboard.total) * 100 : 0;

    return dashboard;
  }
}
