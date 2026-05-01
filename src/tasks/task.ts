import { randomUUID } from "node:crypto";
import { TaskStatus } from "./task-status";

export class Task {
    id: string;
    title: string;
    description: string;
    status: TaskStatus;

    constructor(title: string, description: string) {
        this.id = randomUUID();
        this.title = title;
        this.description = description;
        this.status = TaskStatus.TODO;
    }
}