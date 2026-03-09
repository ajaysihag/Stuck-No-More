/*
  Warnings:

  - Added the required column `honestFeedback` to the `Report` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Report" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "verdict" TEXT NOT NULL,
    "honestFeedback" TEXT NOT NULL,
    "stopDoing" TEXT NOT NULL,
    "doNext" TEXT NOT NULL,
    "actionPlan" TEXT NOT NULL,
    "checkpointStatement" TEXT NOT NULL,
    "isPaid" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Report_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_Report" ("actionPlan", "checkpointStatement", "createdAt", "doNext", "id", "isPaid", "state", "stopDoing", "userId", "verdict") SELECT "actionPlan", "checkpointStatement", "createdAt", "doNext", "id", "isPaid", "state", "stopDoing", "userId", "verdict" FROM "Report";
DROP TABLE "Report";
ALTER TABLE "new_Report" RENAME TO "Report";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
