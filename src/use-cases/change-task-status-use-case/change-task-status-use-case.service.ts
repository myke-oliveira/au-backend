import { Injectable, NotFoundException } from '@nestjs/common';
import { TaskStatus } from '@prisma/client';
import { Task } from '../../entities/task';
import { TasksHistoriesRepository } from '../../repositories/tasks-histories-repositoy';
import { TasksRepository } from '../../repositories/tasks-repository';

@Injectable()
export class ChangeTaskStatusUseCaseService {
  constructor(
    private readonly tasksRepository: TasksRepository,
    private readonly taskHistoryRepository: TasksHistoriesRepository,
  ) { }
  async execute({
    id,
    status,
    comment,
  }: Partial<Task> & { id: string; comment?: string }): Promise<Task> {
    const existingTask = await this.tasksRepository.findOne(id);

    if (status && !Object.values(TaskStatus).includes(status as TaskStatus)) {
      throw new NotFoundException('Invalid task status');
    }

    if (!existingTask) {
      throw new NotFoundException('Task not found');
    }

    if (status && status !== existingTask.status) {
      await this.taskHistoryRepository.create({
        taskId: id,
        fromStatus: existingTask.status,
        toStatus: status,
        comment:
          comment ?? `Status changed from ${existingTask.status} to ${status}`,
        createdAt: new Date(),
      });
    }
    const updatedTask: Partial<Task> = {
      status: status ?? existingTask.status,
    };
    return this.tasksRepository.update(id, updatedTask);
  }
}
