<pre class="vditor-reset" placeholder="" contenteditable="true" spellcheck="false"><h1 data-block="0" id="wysiwyg-Connecting-Express-to-Microsoft-SQL-Server_0" data-marker="#">Connecting Express to Microsoft SQL Server</h1><p data-block="0"><img src="https://file+.vscode-resource.vscode-cdn.net/d%3A/Curriculum/UoEm-Sep-Dec-Classes/Week5/Express-Training-Guide/1.db-conn/image/Readme/sqlserver-express.png" alt="sqlserver-express"/></p><p data-block="0">This guide shows an Express API connected to Microsoft SQL Server using the <code data-marker="`">mssql</code> driver and environment configuration via <code data-marker="`">dotenv</code>.</p><p data-block="0">The guide below uses the code in this repository. Attached is a folder structure:</p><p data-block="0"><img src="https://file+.vscode-resource.vscode-cdn.net/d%3A/Curriculum/UoEm-Sep-Dec-Classes/Week5/Express-Training-Guide/1.db-conn/image/Readme/filder-structure.png" alt="filder-structure"/></p><ul data-tight="true" data-marker="-" data-block="0"><li data-marker="-"><p><code data-marker="`">src/db/todo-db.sql</code> — SQL schema + sample data</p></li><li data-marker="-" data-node-id="20251019114141-29vn3pk"><p><code data-marker="`">.env</code> — environment variables (project root)</p></li><li data-marker="-"><p><code data-marker="`">src/db/config.ts</code> — database config and pool factory</p></li><li data-marker="-" data-node-id="20251019114141-1en55g4"><p><code data-marker="`">src/index.ts</code> — Express app, routes and startup</p></li><li data-marker="-"><p><code data-marker="`">package.json</code> — scripts for running in development</p></li></ul><h2 data-block="0" id="wysiwyg-1--Create-the-database-and-tables_6" data-marker="#">1) Create the database and tables</h2><p data-block="0">Create a database <strong data-marker="**">todo-db</strong> and execute the following SQL commands to create and insert data in VS-Code or SQL Server Management Studio.</p><div class="vditor-wysiwyg__block" data-type="code-block" data-block="0" data-marker="```"><pre class="vditor-wysiwyg__preview" data-render="1"><code class="language-sql hljs vditor-linenumber">
--users table
CREATE TABLE Users (
    userid INT IDENTITY(1,1) PRIMARY KEY,
    first_name VARCHAR(40) NOT NULL,
    last_name VARCHAR(40) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone_number VARCHAR(15)
);

-- Sample data
INSERT INTO Users (first_name, last_name, email, phone_number) VALUES
('Alice', 'Mwangi', 'alice@gmail.com', '0711000001'),
('Brian', 'Kemboi', 'brian@gmail.com', '0711000002'),
('Carol', 'Koech', 'carol@gmail.com', '0711000003'),
('David', 'Mutiso', 'david@gmail.com', '0711000004'),
('Esther', 'Wambui', 'esther@gmail.com', '0711000005');


---todos table
CREATE TABLE Todos (
    todoid INT IDENTITY(1,1) PRIMARY KEY,
    todo_name VARCHAR(100) NOT NULL,
    description VARCHAR(MAX),
    created_at DATETIME DEFAULT GETDATE(),
    due_date DATETIME,
    user_id INT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES Users(userid)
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


-- comments table
CREATE TABLE Comments (
    commentid INT IDENTITY(1,1) PRIMARY KEY,
    comment_name VARCHAR(MAX) NOT NULL,
    todo_id INT NOT NULL,
    user_id INT NOT NULL,
    FOREIGN KEY (todo_id) REFERENCES Todos(todoid),
    FOREIGN KEY (user_id) REFERENCES Users(userid)
);

-- Sample data

INSERT INTO Comments (comment_name, todo_id, user_id) VALUES
('Great progress so far!', 1, 2),
('Need to adjust the deadline.', 1, 3),
('Website images updated successfully.', 2, 1),
('Backup completed with no errors.', 4, 3),
('Logo draft looks amazing.', 5, 4),
('Please recheck test case #23.', 6, 5),
('Invoices reviewed and approved.', 7, 1),
('Access audit pending final review.', 8, 2),
('Add summary to meeting notes.', 3, 1),
('Team agrees with the new logo concept.', 5, 2);


<span class="vditor-linenumber__rows"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></span></code></pre></div><p data-block="0">Notes:</p><ul data-tight="true" data-marker="-" data-block="0"><li data-marker="-"><p>The SQL file contains <code data-marker="`">CREATE TABLE</code> and <code data-marker="`">INSERT</code> statements to seed data used by the API.</p></li><li data-marker="-" data-node-id="20251019114141-qrxlcsx"><p>Make sure the database name in the script matches <code data-marker="`">SQL_DB</code> in your <code data-marker="`">.env</code>.</p></li></ul><h2 data-block="0" id="wysiwyg-2--Install-dependencies-and-create-_11" data-marker="#">2) Install dependencies and create <code data-marker="`">.env</code></h2><p data-block="0">Install node dependencies</p><div class="vditor-wysiwyg__block" data-type="code-block" data-block="0" data-marker="```"><pre class="vditor-wysiwyg__preview" data-render="1"><code class="language-bash hljs vditor-linenumber">pnpm install mssql
