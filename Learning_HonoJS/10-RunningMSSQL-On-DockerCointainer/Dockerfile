# Use the official Microsoft SQL Server image
FROM mcr.microsoft.com/mssql/server:2022-latest

# Set environment variables
ENV ACCEPT_EULA=Y
ENV MSSQL_PID=Express
ENV MSSQL_TCP_PORT=1433

# Create a directory for initialization scripts
USER root
RUN mkdir -p /usr/src/app
WORKDIR /usr/src/app

# Copy initialization scripts
COPY init-db.sql /usr/src/app/
COPY entrypoint.sh /usr/src/app/

# Make the entrypoint script executable
RUN chmod +x /usr/src/app/entrypoint.sh

# Switch back to mssql user
USER mssql

# Expose SQL Server port
EXPOSE 1433

# Use custom entrypoint to initialize database
ENTRYPOINT ["/usr/src/app/entrypoint.sh"]