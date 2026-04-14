import sql from 'mssql';

//MSSQL Database Configuration


// Configuration object for the database connection
export const Config = {
    // Local SQL Server Express with computer name and instance name
    sqlConfig: {
        port: 1433,
        user: 'sa',
        password: 'databasepass',
        server: 'DESKTOP-C13G72C',
        database: 'TodoDB',
        connectionTimeout: 15000,
        requestTimeout: 15000,
        pool: {
            max: 10,
            min: 0,
            idleTimeoutMillis: 30000
        },
        options: {
            encrypt: false,
            trustServerCertificate: true,
            enableArithAbort: true
        }
    }
};


//Create a connection pool - a cache of database connections maintained so that the connections can be reused when future requests to the database are required.

let globalPool: sql.ConnectionPool | null = null;

const initDatabaseConnection = async () => {
    // Return existing connection if already established
    if (globalPool && globalPool.connected) {
        console.log('Using existing database connection');
        return globalPool;
    }

    try {
        globalPool = await sql.connect(Config.sqlConfig); // Establishes a new connection pool using the provided configuration
        console.log('Connected to MSSQL Database');
        return globalPool; // Returns the connected pool for executing queries
    } catch (error) {
        console.error('Database Connection Failed! ', error);
        throw error;
    }
};

// Export function to get the current database pool
export const getDbPool = (): sql.ConnectionPool => {
    if (!globalPool || !globalPool.connected) {
        throw new Error('Database not connected. Call initDatabaseConnection() first.');
    }
    return globalPool;
};

export default initDatabaseConnection; // Export the function to initialize the database connection 