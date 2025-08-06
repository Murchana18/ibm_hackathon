#!/bin/bash

echo "============================================"
echo "   AI Job Portal - Quick Start Script"
echo "============================================"
echo

echo "Installing dependencies..."
npm install

echo
echo "Starting Mock Backend Server and Frontend..."
echo
echo "Backend will run on: http://localhost:8000"
echo "Frontend will run on: http://localhost:5173"
echo
echo "Press Ctrl+C to stop both servers"
echo

npm run dev-with-mock