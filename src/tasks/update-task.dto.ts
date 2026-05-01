import { IsEnum } from "class-validator";
import { TaskStatus } from "./task-status";

export class UpdateTaskDto {
    title?: string;
    description?: string;
    @IsEnum(TaskStatus, { message: 'Status must be one of: todo, in-progress, done' })
    status?: TaskStatus;
}