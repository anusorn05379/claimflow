BEGIN TRY

BEGIN TRAN;

-- CreateTable
CREATE TABLE [dbo].[audit_logs] (
    [id] NVARCHAR(1000) NOT NULL,
    [eventType] VARCHAR(100) NOT NULL,
    [routingKey] VARCHAR(100) NOT NULL,
    [entityId] VARCHAR(100),
    [payload] VARCHAR(max) NOT NULL,
    [processedAt] DATETIME2 NOT NULL CONSTRAINT [audit_logs_processedAt_df] DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT [audit_logs_pkey] PRIMARY KEY CLUSTERED ([id])
);

-- CreateIndex
CREATE NONCLUSTERED INDEX [audit_logs_eventType_idx] ON [dbo].[audit_logs]([eventType]);

-- CreateIndex
CREATE NONCLUSTERED INDEX [audit_logs_routingKey_idx] ON [dbo].[audit_logs]([routingKey]);

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH
