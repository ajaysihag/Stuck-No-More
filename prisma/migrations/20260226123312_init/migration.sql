-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT,
    "status" TEXT NOT NULL,
    "degree" TEXT NOT NULL,
    "branch" TEXT NOT NULL,
    "learningNow" TEXT NOT NULL,
    "learningSinceMonths" INTEGER NOT NULL,
    "hoursPerWeek" INTEGER NOT NULL,
    "hasProjects" BOOLEAN NOT NULL DEFAULT false,
    "projectLinks" TEXT,
    "biggestConfusion" TEXT NOT NULL,
    "hardestThingNow" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "Report" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "verdict" TEXT NOT NULL,
    "stopDoing" TEXT NOT NULL,
    "doNext" TEXT NOT NULL,
    "actionPlan" TEXT NOT NULL,
    "checkpointStatement" TEXT NOT NULL,
    "isPaid" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Report_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
