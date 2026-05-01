import { Injectable } from '@nestjs/common';
import { TasksRepository } from '../repositories/tasks-repository';

@Injectable()
export class GetTasksDashboardUseCaseService {
  constructor(private readonly tasksRepository: TasksRepository) {}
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
      if (task.status === 'todo') {
        dashboard.todo += 1;
      } else if (task.status === 'in-progress') {
        dashboard['in-progress'] += 1;
      } else if (task.status === 'done') {
        dashboard.done += 1;
      }
    });

    dashboard['concludedPercentage'] =
      dashboard.total > 0 ? (dashboard.done / dashboard.total) * 100 : 0;

    return dashboard;
  }
}
