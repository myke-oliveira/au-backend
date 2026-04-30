import { Injectable } from "@nestjs/common";
import { Task } from "../tasks/task";
import { TasksRepository } from "./tasks-repository";

@Injectable()
export class TasksRepositoryInMemory implements TasksRepository {

    private tasks: Task[] = [];

    async create(task: Task): Promise<Task> {
        const newTask: Task = new Task(task.title, task.description);
        this.tasks.push(newTask);
        return newTask;
    }

    async findOne(id: string): Promise<Task | undefined> {
        return this.tasks.find(task => task.id === id);
    }

    async findMany(filter: any): Promise<Task[]> {
        return this.tasks.filter(task => {
            for (const [key, value] of Object.entries(filter)) {
                if (task[key] !== value) {
                    return false;
                }
            }
            return true;
        });
    }

    async update(id: string, task: Partial<Task>): Promise<Task> {
        const index = this.tasks.findIndex(t => t.id === id);
        if (index === -1) {
            throw new Error('Task not found');
        }
        this.tasks[index] = { ...this.tasks[index], ...task };
        return this.tasks[index];
    }

    async delete(id: string): Promise<void> {
        this.tasks = this.tasks.filter(task => task.id !== id);
    }
}