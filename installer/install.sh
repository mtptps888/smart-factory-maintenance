#!/bin/bash

echo "============================================"
echo "Smart Factory Maintenance System"
echo "Installation Script (macOS/Linux)"
echo "============================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "Node.js found:"
node --version
echo ""

# Create directories
echo "Creating directories..."
mkdir -p data logs

# Install SQLite Server dependencies
echo ""
echo "Installing SQLite Server dependencies..."
cd sqlite-server
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install SQLite Server dependencies"
    exit 1
fi
cd ..

# Install Backend dependencies
echo ""
echo "Installing Backend dependencies..."
cd backend
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install Backend dependencies"
    exit 1
fi
cd ..

# Install Frontend dependencies
echo ""
echo "Installing Frontend dependencies..."
cd frontend
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install Frontend dependencies"
    exit 1
fi
cd ..

# Build Frontend
echo ""
echo "Building Frontend..."
cd frontend
npm run build
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to build Frontend"
    exit 1
fi
cd ..

# Create config files
echo ""
echo "Creating configuration files..."

# backend/.env
cat > backend/.env << EOF
PORT=5000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_here_change_in_production
SQLITE_SERVER_URL=http://localhost:3000
EOF

# sqlite-server/.env
cat > sqlite-server/.env << EOF
PORT=3000
DB_PATH=../data/maintenance.db
NODE_ENV=development
EOF

echo ""
echo "============================================"
echo "Installation completed successfully!"
echo "============================================"
echo ""
echo "Next steps:"
echo "1. Run ./start.sh to start the application"
echo ""