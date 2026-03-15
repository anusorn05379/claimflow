BEGIN TRY

BEGIN TRAN;

-- CreateTable
CREATE TABLE [dbo].[claims] (
    [id] NVARCHAR(1000) NOT NULL,
    [claimNumber] NVARCHAR(1000) NOT NULL,
    [policyNumber] NVARCHAR(1000) NOT NULL,
    [customerName] NVARCHAR(1000) NOT NULL,
    [incidentDate] DATETIME2 NOT NULL,
    [claimAmount] DECIMAL(18,2) NOT NULL,
    [reason] NVARCHAR(1000) NOT NULL,
    [status] VARCHAR(30) NOT NULL CONSTRAINT [claims_status_df] DEFAULT 'SUBMITTED',
    [createdAt] DATETIME2 NOT NULL CONSTRAINT [claims_createdAt_df] DEFAULT CURRENT_TIMESTAMP,
    [updatedAt] DATETIME2 NOT NULL,
    CONSTRAINT [claims_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [claims_claimNumber_key] UNIQUE NONCLUSTERED ([claimNumber])
);

-- CreateIndex
CREATE NONCLUSTERED INDEX [claims_status_idx] ON [dbo].[claims]([status]);

-- CreateIndex
CREATE NONCLUSTERED INDEX [claims_policyNumber_idx] ON [dbo].[claims]([policyNumber]);

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH
