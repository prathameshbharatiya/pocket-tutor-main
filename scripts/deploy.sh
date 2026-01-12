#!/bin/bash

# Pocket Tutor Deployment Helper Script
# This script helps verify your environment and provides deployment guidance

set -e

echo "🚀 Pocket Tutor Deployment Helper"
echo "=================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check prerequisites
echo "📋 Checking prerequisites..."
echo ""

# Check Node.js
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo -e "${GREEN}✓${NC} Node.js installed: $NODE_VERSION"
else
    echo -e "${RED}✗${NC} Node.js not found. Please install Node.js 18+"
    exit 1
fi

# Check npm
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo -e "${GREEN}✓${NC} npm installed: $NPM_VERSION"
else
    echo -e "${RED}✗${NC} npm not found"
    exit 1
fi

# Check Python
if command -v python3 &> /dev/null; then
    PYTHON_VERSION=$(python3 --version)
    echo -e "${GREEN}✓${NC} Python installed: $PYTHON_VERSION"
else
    echo -e "${YELLOW}⚠${NC} Python not found. Required for AI service"
fi

# Check Git
if command -v git &> /dev/null; then
    GIT_VERSION=$(git --version)
    echo -e "${GREEN}✓${NC} Git installed: $GIT_VERSION"
else
    echo -e "${RED}✗${NC} Git not found"
    exit 1
fi

# Check Supabase CLI
if command -v supabase &> /dev/null; then
    echo -e "${GREEN}✓${NC} Supabase CLI installed"
else
    echo -e "${YELLOW}⚠${NC} Supabase CLI not found. Install with: npm install -g supabase"
fi

echo ""
echo "=================================="
echo ""

# Check environment files
echo "📝 Checking environment configuration..."
echo ""

if [ -f ".env.example" ]; then
    echo -e "${GREEN}✓${NC} Root .env.example found"
else
    echo -e "${YELLOW}⚠${NC} Root .env.example not found"
fi

if [ -f "frontend/.env.production.example" ]; then
    echo -e "${GREEN}✓${NC} Frontend production env template found"
else
    echo -e "${RED}✗${NC} Frontend production env template missing"
fi

if [ -f "backend/.env.production.example" ]; then
    echo -e "${GREEN}✓${NC} Backend production env template found"
else
    echo -e "${RED}✗${NC} Backend production env template missing"
fi

if [ -f "ai-service/.env.production.example" ]; then
    echo -e "${GREEN}✓${NC} AI service production env template found"
else
    echo -e "${RED}✗${NC} AI service production env template missing"
fi

echo ""
echo "=================================="
echo ""

# Installation check
echo "📦 Checking dependencies..."
echo ""

if [ -d "frontend/node_modules" ]; then
    echo -e "${GREEN}✓${NC} Frontend dependencies installed"
else
    echo -e "${YELLOW}⚠${NC} Frontend dependencies not installed. Run: cd frontend && npm install"
fi

if [ -d "backend/node_modules" ]; then
    echo -e "${GREEN}✓${NC} Backend dependencies installed"
else
    echo -e "${YELLOW}⚠${NC} Backend dependencies not installed. Run: cd backend && npm install"
fi

echo ""
echo "=================================="
echo ""

# Next steps
echo "🎯 Next Steps for Deployment:"
echo ""
echo "1. ${YELLOW}Supabase Setup${NC}"
echo "   - Create project at https://app.supabase.com"
echo "   - Run migrations: supabase db push"
echo "   - Copy API keys from Settings → API"
echo ""
echo "2. ${YELLOW}Frontend Deployment (Vercel)${NC}"
echo "   - Connect repository at https://vercel.com/new"
echo "   - Set root directory to 'frontend'"
echo "   - Add environment variables from frontend/.env.production.example"
echo "   - Deploy!"
echo ""
echo "3. ${YELLOW}Backend Deployment (Railway)${NC}"
echo "   - Create new project at https://railway.app/new"
echo "   - Set root directory to 'backend'"
echo "   - Add environment variables from backend/.env.production.example"
echo "   - Deploy!"
echo ""
echo "4. ${YELLOW}AI Service Deployment (Railway)${NC}"
echo "   - Add new service to Railway project"
echo "   - Set root directory to 'ai-service'"
echo "   - Add environment variables from ai-service/.env.production.example"
echo "   - Deploy!"
echo ""
echo "📚 Full documentation: See DEPLOYMENT.md"
echo ""
echo "=================================="
echo ""

# Ask if user wants to install dependencies
read -p "Would you like to install frontend and backend dependencies now? (y/n) " -n 1 -r
echo ""
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo ""
    echo "Installing frontend dependencies..."
    cd frontend && npm install
    echo ""
    echo "Installing backend dependencies..."
    cd ../backend && npm install
    cd ..
    echo ""
    echo -e "${GREEN}✓${NC} Dependencies installed successfully!"
fi

echo ""
echo "✨ Setup check complete!"
echo ""
