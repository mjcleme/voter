#!/bin/bash

# Voter App - Quick Start Script
# This script builds and runs the voter application

set -e  # Exit on error

echo "╔════════════════════════════════════════════════════════════════════╗"
echo "║                    VOTER APP - QUICK START                        ║"
echo "╚════════════════════════════════════════════════════════════════════╝"
echo ""

# Get the directory where this script is located
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$SCRIPT_DIR"

echo "📦 Step 1: Building frontend..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
cd ui
npm install > /dev/null 2>&1
npm run build > /dev/null 2>&1
cd ..
echo "✓ Frontend built successfully"
echo ""

echo "📋 Step 2: Copying built files to public..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
rm -rf public/*.js public/*.css public/assets 2>/dev/null || true
cp -r ui/dist/* public/
echo "✓ Files copied to public/"
echo ""

echo "📚 Step 3: Installing backend dependencies..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
npm install > /dev/null 2>&1
echo "✓ Backend dependencies installed"
echo ""

echo "🚀 Step 4: Starting server..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "✓ Server starting on http://localhost:4000"
echo ""
echo "   🔗 Main app:  http://localhost:4000/"
echo "   📊 Admin:     http://localhost:4000/admin"
echo ""
echo "   Login as voter:  any_email@example.com"
echo "   Login as admin:  lsj@byu.edu"
echo ""
echo "Press Ctrl+C to stop the server"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

node index.js
