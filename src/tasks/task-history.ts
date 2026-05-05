import { randomUUID } from "node:crypto";

export class TaskHistory {
  taskId: string;
  fromStatus: string;
  toStatus: string;
  comment: string;
  createdAt: Date;

  constructor(fromStatus: string, toStatus: string, comment: string) {
    this.taskId = randomUUID();
    this.fromStatus = fromStatus;
    this.toStatus = toStatus;
    this.comment = comment;
    this.createdAt = new Date();
  }
}
