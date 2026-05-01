import { Injectable } from '@nestjs/common';
import { TasksRepository } from '../repositories/tasks-repository';
import { Task } from '../tasks/task';

@Injectable()
export class UpdateTaskUseCaseService {
    constructor(private readonly tasksRepository: TasksRepository) { }
    async execute({ id, title, description, status }: Partial<Task> & { id: string }): Promise<Task> {
        const existingTask = await this.tasksRepository.findOne(id);
        if (!existingTask) {
            console.log(`Task with id ${id} not found`);
            console.log('Existing tasks:', await this.tasksRepository.findMany({}));
            throw new Error('Task not found');
        }
        const updatedTask: Partial<Task> = {
            title: title ?? existingTask.title,
            description: description ?? existingTask.description,
            status: status ?? existingTask.status,
        };
        return this.tasksRepository.update(id, updatedTask);
    }
}
