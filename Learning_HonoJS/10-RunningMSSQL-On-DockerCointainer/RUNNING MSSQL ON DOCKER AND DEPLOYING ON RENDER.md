# Running MSSQL on Docker and Deploying on Render

This project demonstrates how to run Microsoft SQL Server in a Docker container for local development and deploy it to Render for production use.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Local Development Setup](#local-development-setup)
- [Docker Configuration](#docker-configuration)
- [Environment Variables](#environment-variables)
- [Database Initialization](#database-initialization)
- [Deploying to Render](#deploying-to-render)
- [Connection Information](#connection-information)
- [Troubleshooting](#troubleshooting)
- [SQL Server Management](#sql-server-management)

## Prerequisites

- Docker and Docker Compose installed
- Git for version control
- A Render account for deployment
- SQL Server Management Studio (SSMS) or Azure Data Studio (optional)

## Local Development Setup

### 1. Clone and Setup Environment

```bash
# Clone your repository
git clone <your-repository-url>
cd 10-RunningMSSQL-On-DockerCointainer

# Copy environment variables template
cp .env.example .env
```

### 2. Configure Environment Variables

Edit the `.env` file with your settings:

```env
MSSQL_SA_PASSWORD=YourStrongPassword123!
DATABASE_NAME=SampleDB
MSSQL_PID=Express
```

**Important**: The SA password must meet SQL Server's complexity requirements:
- At least 8 characters
- Contains uppercase and lowercase letters
- Contains numbers
- Contains special characters

### 3. Start the Database

```bash
# Build and start the container
docker-compose up -d

# Check container status
docker-compose ps

# View logs
docker-compose logs -f mssql
```

### 4. Verify Database Connection

```bash
# Connect to the database container
docker exec -it mssql-server /opt/mssql-tools/bin/sqlcmd -S localhost -U sa -P 'YourStrongPassword123!'

# Or use docker-compose
docker-compose exec mssql /opt/mssql-tools/bin/sqlcmd -S localhost -U sa -P 'YourStrongPassword123!'
```

## Docker Configuration

### Dockerfile

The Dockerfile uses the official Microsoft SQL Server 2022 Express image and includes:

- SQL Server Express Edition
- Custom initialization scripts
- Proper user permissions
- Health checks

### Docker Compose

The `docker-compose.yml` provides:

- MSSQL Server service
- Adminer web interface (accessible at http://localhost:8080)
- Volume persistence
- Network configuration
- Health checks

### Key Features

- **Persistent Storage**: Database files are stored in a Docker volume
- **Web Interface**: Adminer provides a web-based database management tool
- **Health Checks**: Automatic container health monitoring
- **Network Isolation**: Services run in a dedicated network

## Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `MSSQL_SA_PASSWORD` | SA user password | - | Yes |
| `ACCEPT_EULA` | Accept SQL Server EULA | Y | Yes |
| `MSSQL_PID` | SQL Server edition | Express | No |
| `MSSQL_TCP_PORT` | SQL Server port | 1433 | No |
| `DATABASE_NAME` | Initial database name | SampleDB | No |

## Database Initialization

The `init-db.sql` script automatically:

1. Creates a sample database (`SampleDB`)
2. Creates a `Users` table with sample data
3. Adds indexes for performance
4. Creates stored procedures
5. Inserts test data

### Sample Data Structure

```sql
Users Table:
- Id (INT, Primary Key, Identity)
- FirstName (NVARCHAR(50))
- LastName (NVARCHAR(50))
- Email (NVARCHAR(100), Unique)
- CreatedAt (DATETIME2)
- IsActive (BIT)
```

## Deploying to Render

### 1. Prepare Your Repository

Ensure all files are committed to your Git repository:

```bash
git add .
git commit -m "Initial MSSQL Docker setup"
git push origin main
```

### 2. Create Render Service

1. Log in to [Render Dashboard](https://dashboard.render.com)
2. Click "New +" → "Blueprint"
3. Connect your Git repository
4. Render will automatically detect the `render.yaml` file

### 3. Configure Environment Variables

In the Render dashboard, set these environment variables:

- `MSSQL_SA_PASSWORD`: Strong password (Render can generate this)
- `ACCEPT_EULA`: Y
- `MSSQL_PID`: Express

### 4. Deploy

- Click "Create New Service"
- Monitor the deployment logs
- Once deployed, note the internal service URL

### Render Configuration Details

The `render.yaml` file configures:

- **Service Type**: Private service (pserv)
- **Runtime**: Docker
- **Plan**: Starter (can be upgraded)
- **Persistent Disk**: 10GB for database files
- **Auto-generated Password**: Secure SA password

## Connection Information

### Local Development

- **Server**: localhost,1433
- **Username**: sa
- **Password**: (from your .env file)
- **Database**: SampleDB

### Render Deployment

- **Server**: [service-name].onrender.com,1433
- **Username**: sa
- **Password**: (from Render environment variables)
- **Database**: SampleDB

### Connection Strings

**Local:**
```
Server=localhost,1433;Database=SampleDB;User Id=sa;Password=YourStrongPassword123!;TrustServerCertificate=true;
```

**Render:**
```
Server=your-service.onrender.com,1433;Database=SampleDB;User Id=sa;Password=RenderGeneratedPassword;TrustServerCertificate=true;
```

## SQL Server Management

### Using Adminer (Local)

1. Open http://localhost:8080
2. Select "MS SQL (beta)"
3. Server: mssql:1433
4. Username: sa
5. Password: (your SA password)
6. Database: SampleDB

### Using SQL Server Management Studio

1. Connect to localhost,1433 (local) or service URL (Render)
2. Use SQL Server Authentication
3. Username: sa
4. Password: your configured password

### Common SQL Commands

```sql
-- Check database status
SELECT name FROM sys.databases;

-- View sample data
USE SampleDB;
SELECT * FROM Users;

-- Check server information
SELECT @@VERSION;

-- Get user count using stored procedure
EXEC GetUserCount;
```

## Troubleshooting

### Container Won't Start

```bash
# Check container logs
docker-compose logs mssql

# Check if port is already in use
netstat -an | grep 1433

# Restart services
docker-compose down
docker-compose up -d
```

### Password Issues

- Ensure password meets complexity requirements
- Check for special characters that might need escaping
- Verify environment variables are properly set

### Connection Issues

```bash
# Test connection from container
docker exec -it mssql-server /opt/mssql-tools/bin/sqlcmd -S localhost -U sa -P 'YourPassword'

# Check if SQL Server is ready
docker exec -it mssql-server /opt/mssql-tools/bin/sqlcmd -S localhost -U sa -P 'YourPassword' -Q "SELECT 1"
```

### Database Initialization Failed

```bash
# Check initialization logs
docker-compose logs mssql | grep -i error

# Manually run initialization
docker exec -it mssql-server /opt/mssql-tools/bin/sqlcmd -S localhost -U sa -P 'YourPassword' -i /usr/src/app/init-db.sql
```

### Render Deployment Issues

1. **Build Failures**: Check Dockerfile syntax and dependencies
2. **Environment Variables**: Verify all required variables are set
3. **Memory Issues**: Consider upgrading to a higher plan
4. **Connectivity**: Ensure firewall settings allow SQL Server connections

### Performance Optimization

```sql
-- Monitor active connections
SELECT 
    session_id,
    login_name,
    host_name,
    program_name,
    status
FROM sys.dm_exec_sessions 
WHERE is_user_process = 1;

-- Check database size
SELECT 
    DB_NAME() AS DatabaseName,
    (SELECT SUM(size) FROM sys.master_files WHERE database_id = DB_ID()) * 8.0 / 1024 AS 'Database Size (MB)';
```

## Security Considerations

### For Production Deployment

1. **Strong Passwords**: Use complex passwords for SA account
2. **Network Security**: Configure proper firewall rules
3. **SSL/TLS**: Enable encrypted connections
4. **Regular Backups**: Implement backup strategies
5. **User Management**: Create specific database users instead of using SA

### Backup Strategy

```sql
-- Create database backup
BACKUP DATABASE SampleDB 
TO DISK = '/var/opt/mssql/backup/SampleDB.bak'
WITH FORMAT, INIT;

-- Restore database
RESTORE DATABASE SampleDB 
FROM DISK = '/var/opt/mssql/backup/SampleDB.bak'
WITH REPLACE;
```

## Additional Resources

- [SQL Server on Docker Documentation](https://docs.microsoft.com/en-us/sql/linux/sql-server-linux-docker-container-deployment)
- [Render Documentation](https://render.com/docs)
- [SQL Server Best Practices](https://docs.microsoft.com/en-us/sql/relational-databases/security/security-center-for-sql-server-database-engine-and-azure-sql-database)

## Support

For issues and questions:

1. Check the troubleshooting section above
2. Review container logs: `docker-compose logs`
3. Verify environment configuration
4. Check Render service logs in dashboard

---

**Note**: This setup is designed for development and small-scale production use. For enterprise deployments, consider additional security hardening, monitoring, and backup solutions.