USE [master];
GO

IF DB_ID(N'Keycloak') IS NULL
    CREATE DATABASE [Keycloak];
GO

IF EXISTS (
    SELECT 1
    FROM sys.databases
    WHERE name = N'Keycloak' AND is_read_committed_snapshot_on = 0
)
    ALTER DATABASE [Keycloak] SET READ_COMMITTED_SNAPSHOT ON WITH NO_WAIT;
GO

IF SUSER_ID(N'keycloak_app') IS NULL
BEGIN
    DECLARE @password nvarchar(max) = CONVERT(nvarchar(max), 0x$(KC_DB_PASSWORD_HEX));
    IF DATALENGTH(@password) NOT BETWEEN 16 AND 256
        THROW 50000, 'KC_DB_PASSWORD must be between 8 and 128 UTF-16 code units.', 1;

    DECLARE @createLogin nvarchar(max) =
        N'CREATE LOGIN [keycloak_app] WITH PASSWORD = N' + QUOTENAME(@password, '''') + N';';
    EXEC sys.sp_executesql @createLogin;
END;
GO

USE [Keycloak];
GO

IF DATABASE_PRINCIPAL_ID(N'keycloak_app') IS NULL
    CREATE USER [keycloak_app] FOR LOGIN [keycloak_app] WITH DEFAULT_SCHEMA = [dbo];

IF ISNULL(IS_ROLEMEMBER(N'db_owner', N'keycloak_app'), 0) = 0
    ALTER ROLE [db_owner] ADD MEMBER [keycloak_app];
GO
