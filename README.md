# Smart Factory Maintenance System

A comprehensive maintenance management system for industrial factories with real-time monitoring, scheduling, and reporting capabilities.

## Features

- **Machine Management**: Track all equipment and machinery
- **Maintenance Scheduling**: Plan and schedule preventive and corrective maintenance
- **Maintenance Records**: Complete history of all maintenance activities
- **Reports**: Generate detailed maintenance reports
- **User Management**: Role-based access control
- **Real-time Updates**: Live status updates and notifications

## System Requirements

- Node.js 14+ (will be bundled in portable version)
- 4GB RAM minimum
- 500MB disk space
- Windows 7+, macOS 10.12+, or Linux (Ubuntu 18.04+)

## Installation

### Windows

1. Download the installer or ZIP file
2. Run `install.bat`
3. Run `start.bat` to start the application

### macOS/Linux

1. Download the ZIP file
2. Extract the archive
3. Run `chmod +x install.sh start.sh`
4. Run `./install.sh`
5. Run `./start.sh` to start the application

## Default Credentials

- **Username**: admin
- **Password**: password123

⚠️ **IMPORTANT**: Change the default password after first login!

## Architecture

### Components

- **Frontend**: React-based web application
- **Backend API**: Express.js REST API
- **Database**: SQLite with standalone server
- **Authentication**: JWT-based authentication

### Service Ports

- Frontend: http://localhost:3001
- Backend API: http://localhost:5000
- SQLite Server: http://localhost:3000 (internal)

## Configuration

### Backend Configuration

Edit `backend/.env`:

```env
PORT=5000
NODE_ENV=development
JWT_SECRET=your_secret_key_here
SQLITE_SERVER_URL=http://localhost:3000