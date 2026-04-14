
--users table
CREATE TABLE Users (
    user_id INT IDENTITY(1,1) PRIMARY KEY,
    first_name VARCHAR(40) NOT NULL,
    last_name VARCHAR(40) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone_number VARCHAR(15),
    password VARCHAR(255) NOT NULL,
    user_type VARCHAR(20) CHECK (user_type IN ('admin', 'user')) NOT NULL DEFAULT 'user'
);


-- query to add password column
ALTER TABLE Users ADD password VARCHAR(255) NOT NULL DEFAULT 'password123';
-- query to UPDATE password for all users

 UPDATE Users SET user_type = 'admin' WHERE email = 'admin@example.com';

-- Sample data
INSERT INTO Users (first_name, last_name, email, phone_number, password) VALUES
('Denis', 'Mwangi', 'denis@gmail.com', '0711000001', 'password123'),
('Brian', 'Kemboi', 'brian@gmail.com', '0711000002', 'password123'),
('Carol', 'Koech', 'carol@gmail.com', '0711000003', 'password123'),
('David', 'Mutiso', 'david@gmail.com', '0711000004', 'password123'),
('Esther', 'Wambui', 'esther@gmail.com', '0711000005', 'password123');


---todos table
CREATE TABLE Todos (
    todo_id INT IDENTITY(1,1) PRIMARY KEY,
    todo_name VARCHAR(100) NOT NULL,
    description VARCHAR(MAX),
    created_at DATETIME DEFAULT GETDATE(),
    due_date DATETIME,
    user_id INT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

-- Sample data
INSERT INTO Todos (todo_name, description, created_at, due_date, user_id) VALUES
('Finish Project Plan', 'Prepare project plan for QA.', GETDATE(), '2025-10-09 00:00:00', 1),
('Update Website', 'Add new blog section and images.', GETDATE(), '2025-10-14 00:00:00', 2),
('Team Meeting', 'Weekly catch-up meeting.', GETDATE(), '2025-10-07 00:00:00', 1),
('Database Backup', 'Perform full SQL backup.', GETDATE(), '2025-10-12 00:00:00', 3),
('Create Logo Design', 'Work on new branding logo.', GETDATE(), '2025-10-22 00:00:00', 4),
('QA Testing', 'Run test cases for new feature.', GETDATE(), '2025-10-20 00:00:00', 5),
('Prepare Invoice', 'Generate invoices for clients.', GETDATE(), '2025-10-09 00:00:00', 3),
('Security Audit', 'Review user permissions and access.', GETDATE(), '2025-10-09 00:00:00', 2);




--Drop table Todo
DROP TABLE Todos;

--Reseed Todos table to start from 1
DBCC CHECKIDENT ('Todos', RESEED, 1);



