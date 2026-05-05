import { Injectable } from '@nestjs/common';
import { TasksRepository } from '../../repositories/tasks-repository';
import { Task } from '../../tasks/task';

@Injectable()
export class CreateTasksUseCaseService {
  constructor(private readonly tasksRepository: TasksRepository) { }
  async execute({
    title,
    description,
  }: Omit<Task, 'id' | 'status'>): Promise<Task> {
    const newTask: Task = new Task(title, description);
    return this.tasksRepository.create(newTask);
  }
}
