import { IsEnum } from 'class-validator';
import { TaskStatus } from './task-status';

export class UpdateTaskDto {
  title?: string;
  description?: string;
  @IsEnum(TaskStatus, {
    message: 'Status must be one of: TODO, IN_PROGRESS, DONE',
  })
  status?: TaskStatus;
}
