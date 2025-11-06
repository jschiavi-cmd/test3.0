#!/bin/bash
# BMWarehouse Local Testing Script

echo "=================================="
echo "   BMWarehouse Local Testing     "
echo "=================================="
echo ""

# Check if Node.js is installed
if command -v node &> /dev/null; then
    echo "✅ Node.js detected"
    echo "Starting BMWarehouse server..."
    echo ""
    node server.js
elif command -v python3 &> /dev/null; then
    echo "⚠️  Node.js not found, using Python instead"
    echo "Starting Python server..."
    echo ""
    python3 -m http.server 8080
elif command -v python &> /dev/null; then
    echo "⚠️  Node.js not found, using Python 2 instead"
    echo "Starting Python server..."
    echo ""
    python -m SimpleHTTPServer 8080
else
    echo "❌ ERROR: No suitable server found!"
    echo ""
    echo "Please install one of the following:"
    echo "  - Node.js: https://nodejs.org"
    echo "  - Python: https://python.org"
    echo ""
    echo "Or open index.html directly in your browser"
    exit 1
fi
