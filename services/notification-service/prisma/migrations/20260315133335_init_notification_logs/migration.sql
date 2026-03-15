BEGIN TRY

BEGIN TRAN;

-- CreateTable
CREATE TABLE [dbo].[notification_logs] (
    [id] NVARCHAR(1000) NOT NULL,
    [eventType] VARCHAR(100) NOT NULL,
    [title] VARCHAR(200) NOT NULL,
    [message] VARCHAR(max) NOT NULL,
    [claimId] VARCHAR(100),
    [claimNumber] VARCHAR(100),
    [status] VARCHAR(50),
    [isRead] BIT NOT NULL CONSTRAINT [notification_logs_isRead_df] DEFAULT 0,
    [sentAt] DATETIME2 NOT NULL CONSTRAINT [notification_logs_sentAt_df] DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT [notification_logs_pkey] PRIMARY KEY CLUSTERED ([id])
);

-- CreateIndex
CREATE NONCLUSTERED INDEX [notification_logs_eventType_idx] ON [dbo].[notification_logs]([eventType]);

-- CreateIndex
CREATE NONCLUSTERED INDEX [notification_logs_claimId_idx] ON [dbo].[notification_logs]([claimId]);

-- CreateIndex
CREATE NONCLUSTERED INDEX [notification_logs_claimNumber_idx] ON [dbo].[notification_logs]([claimNumber]);

-- CreateIndex
CREATE NONCLUSTERED INDEX [notification_logs_isRead_idx] ON [dbo].[notification_logs]([isRead]);

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH
