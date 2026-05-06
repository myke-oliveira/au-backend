import { TaskHistory } from '../entities/task-history';

export abstract class TasksHistoriesRepository {
  abstract create(task: TaskHistory): Promise<TaskHistory>;
  abstract findOne(id: string): Promise<TaskHistory | undefined>;
  abstract findMany(filter: any): Promise<TaskHistory[]>;
  abstract update(
    id: string,
    taskHistory: Partial<TaskHistory>,
  ): Promise<TaskHistory>;
  abstract delete(id: string): Promise<void>;
}
