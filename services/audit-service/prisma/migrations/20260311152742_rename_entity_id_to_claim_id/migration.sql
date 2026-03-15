/*
  Warnings:

  - You are about to drop the column `entityId` on the `audit_logs` table. All the data in the column will be lost.

*/
BEGIN TRY

BEGIN TRAN;

-- DropIndex
DROP INDEX [audit_logs_routingKey_idx] ON [dbo].[audit_logs];

-- AlterTable
ALTER TABLE [dbo].[audit_logs] DROP COLUMN [entityId];
ALTER TABLE [dbo].[audit_logs] ADD [claimId] VARCHAR(100),
[claimNumber] VARCHAR(100),
[status] VARCHAR(50);

-- CreateIndex
CREATE NONCLUSTERED INDEX [audit_logs_claimId_idx] ON [dbo].[audit_logs]([claimId]);

-- CreateIndex
CREATE NONCLUSTERED INDEX [audit_logs_claimNumber_idx] ON [dbo].[audit_logs]([claimNumber]);

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH
