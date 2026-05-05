/*
  Warnings:

  - Added the required column `comment` to the `TaskHistory` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "TaskHistory" ADD COLUMN     "comment" TEXT NOT NULL;
