#!/bin/bash

echo "============================================"
echo "Smart Factory Maintenance System"
echo "Starting Application..."
echo "============================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed"
    exit 1
fi

# Create logs directory
mkdir -p logs

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "Shutting down application..."
    kill $SQLITE_PID $BACKEND_PID 2>/dev/null
    wait $SQLITE_PID $BACKEND_PID 2>/dev/null
    echo "Application stopped"
    exit 0
}

# Trap CTRL+C
trap cleanup SIGINT

# Start SQLite Server
echo "Starting SQLite Server on port 3000..."
cd sqlite-server
npm start > ../logs/sqlite-server.log 2>&1 &
SQLITE_PID=$!
cd ..
sleep 2

# Start Backend
echo "Starting Backend API on port 5000..."
cd backend
npm start > ../logs/backend.log 2>&1 &
BACKEND_PID=$!
cd ..
sleep 2

# Start Frontend
echo "Starting Frontend on port 3001..."
cd frontend
npm start &
FRONTEND_PID=$!
cd ..

echo ""
echo "============================================"
echo "Application started!"
echo "============================================"
echo ""
echo "URLs:"
echo "- Frontend:      http://localhost:3000"
echo "- Backend API:   http://localhost:5000"
echo "- SQLite Server: http://localhost:3000 (internal)"
echo ""
echo "Default credentials:"
echo "- Username: admin"
echo "- Password: password123"
echo ""
echo "Logs are saved in the logs/ directory"
echo ""
echo "Press Ctrl+C to stop the application"
echo ""

# Wait for all processes
wait