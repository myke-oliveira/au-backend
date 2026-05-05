import { Injectable } from '@nestjs/common';
import { TasksRepository } from '../repositories/tasks-repository';

@Injectable()
export class GetTasksDashboardUseCaseService {
  constructor(private readonly tasksRepository: TasksRepository) { }
  async execute() {
    const tasks = await this.tasksRepository.findMany({});
    const dashboard = {
      total: tasks.length,
      todo: 0,
      'in-progress': 0,
      done: 0,
      concludedPercentage: 0,
    };

    tasks.forEach((task) => {
      if (task.status === 'TODO') {
        dashboard.todo += 1;
      } else if (task.status === 'IN_PROGRESS') {
        dashboard['in-progress'] += 1;
      } else if (task.status === 'DONE') {
        dashboard.done += 1;
      }
    });

    dashboard['concludedPercentage'] =
      dashboard.total > 0 ? (dashboard.done / dashboard.total) * 100 : 0;

    return dashboard;
  }
}
