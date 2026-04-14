-- Database initialization script for MSSQL Server
-- This script will create a Todo application database with Users and Todos tables

-- Create a new database
IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = N'TodoMgntDB')
BEGIN
    CREATE DATABASE TodoMgntDB;
END
GO

-- Use the new database
USE TodoMgntDB;
GO

-- Create Users table
IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='Users' AND xtype='U')
BEGIN
    CREATE TABLE Users (
        user_id INT IDENTITY(1,1) PRIMARY KEY,
        first_name NVARCHAR(50) NOT NULL,
        last_name NVARCHAR(50) NOT NULL,
        email NVARCHAR(100) UNIQUE NOT NULL,
        phone_number NVARCHAR(20),
        password NVARCHAR(255) NOT NULL,
        user_type NVARCHAR(10) NOT NULL CHECK (user_type IN ('admin', 'user')) DEFAULT 'user'
    );
END
GO

-- Create Todos table
IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='Todos' AND xtype='U')
BEGIN
    CREATE TABLE Todos (
        todo_id INT IDENTITY(1,1) PRIMARY KEY,
        todo_name NVARCHAR(100) NOT NULL,
        description NVARCHAR(500),
        due_date DATE,
        user_id INT NOT NULL,
        created_at DATETIME2 DEFAULT GETDATE(),
        FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE
    );
END
GO

-- Insert sample users
IF NOT EXISTS (SELECT * FROM Users)
BEGIN
    INSERT INTO Users (first_name, last_name, email, phone_number, password, user_type) VALUES 
    ('John', 'Doe', 'john.doe@example.com', '+1234567890', 'hashedpassword123', 'admin'),
    ('Jane', 'Smith', 'jane.smith@example.com', '+1234567891', 'hashedpassword456', 'user'),
    ('Mike', 'Johnson', 'mike.johnson@example.com', '+1234567892', 'hashedpassword789', 'user'),
    ('Sarah', 'Wilson', 'sarah.wilson@example.com', '+1234567893', 'hashedpassword101', 'user'),
    ('David', 'Brown', 'david.brown@example.com', '+1234567894', 'hashedpassword112', 'user');
END
GO

-- Insert sample todos
IF NOT EXISTS (SELECT * FROM Todos)
BEGIN
    INSERT INTO Todos (todo_name, description, due_date, user_id) VALUES 
    ('Complete project proposal', 'Finalize the project proposal document for Q4', '2025-11-15', 1),
    ('Review code changes', 'Review pull requests from the development team', '2025-11-01', 1),
    ('Prepare presentation', 'Create slides for the client meeting', '2025-11-05', 2),
    ('Database optimization', 'Optimize queries for better performance', '2025-11-10', 3),
    ('User testing', 'Conduct user acceptance testing', '2025-11-20', 2),
    ('Documentation update', 'Update API documentation', '2025-11-08', 4),
    ('Security audit', 'Perform security assessment', '2025-11-12', 5),
    ('Team meeting prep', 'Prepare agenda for weekly team meeting', '2025-11-02', 3);
END
GO

-- Create stored procedures for common operations
IF NOT EXISTS (SELECT * FROM sys.objects WHERE type = 'P' AND name = 'GetUserTodos')
BEGIN
    EXEC('
    CREATE PROCEDURE GetUserTodos
        @user_id INT
    AS
    BEGIN
        SELECT 
            t.todo_id,
            t.todo_name,
            t.description,
            t.due_date,
            t.created_at,
            u.first_name + '' '' + u.last_name AS user_name
        FROM Todos t
        INNER JOIN Users u ON t.user_id = u.user_id
        WHERE t.user_id = @user_id
        ORDER BY t.due_date ASC;
    END
    ')
END
GO

IF NOT EXISTS (SELECT * FROM sys.objects WHERE type = 'P' AND name = 'GetAllTodos')
BEGIN
    EXEC('
    CREATE PROCEDURE GetAllTodos
    AS
    BEGIN
        SELECT 
            t.todo_id,
            t.todo_name,
            t.description,
            t.due_date,
            t.created_at,
            t.user_id,
            u.first_name + '' '' + u.last_name AS user_name,
            u.email
        FROM Todos t
        INNER JOIN Users u ON t.user_id = u.user_id
        ORDER BY t.created_at DESC;
    END
    ')
END
GO

IF NOT EXISTS (SELECT * FROM sys.objects WHERE type = 'P' AND name = 'GetUserCount')
BEGIN
    EXEC('
    CREATE PROCEDURE GetUserCount
    AS
    BEGIN
        SELECT COUNT(*) as UserCount FROM Users;
    END
    ')
END
GO

-- Create indexes for better performance
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IX_Users_Email')
BEGIN
    CREATE INDEX IX_Users_Email ON Users(email);
END
GO

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IX_Todos_UserId')
BEGIN
    CREATE INDEX IX_Todos_UserId ON Todos(user_id);
END
GO

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IX_Todos_DueDate')
BEGIN
    CREATE INDEX IX_Todos_DueDate ON Todos(due_date);
END
GO

PRINT 'Database initialization completed successfully!';