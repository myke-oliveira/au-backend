import { Task } from "../tasks/task";

export abstract class TasksRepository {
    abstract create(task: Task): Promise<Task>;
    abstract findOne(id: string): Promise<Task | undefined>;
    abstract findMany(filter: any): Promise<Task[]>;
    abstract update(id: string, task: Partial<Task>): Promise<Task>;
    abstract delete(id: string): Promise<void>;
}