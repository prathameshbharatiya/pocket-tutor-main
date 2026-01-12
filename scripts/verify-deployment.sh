#!/bin/bash

# Pocket Tutor Deployment Verification Script
# Tests all production endpoints and verifies deployment

set -e

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
FRONTEND_URL="${FRONTEND_URL:-}"
BACKEND_URL="${BACKEND_URL:-}"
AI_SERVICE_URL="${AI_SERVICE_URL:-}"

echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${BLUE}  Pocket Tutor Deployment Verification${NC}"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""

# Check if URLs are provided
if [ -z "$FRONTEND_URL" ]; then
    echo -e "${YELLOW}Enter your Frontend URL (Vercel):${NC}"
    read -p "https://" FRONTEND_INPUT
    FRONTEND_URL="https://${FRONTEND_INPUT}"
fi

if [ -z "$BACKEND_URL" ]; then
    echo -e "${YELLOW}Enter your Backend URL (Railway):${NC}"
    read -p "https://" BACKEND_INPUT
    BACKEND_URL="https://${BACKEND_INPUT}"
fi

if [ -z "$AI_SERVICE_URL" ]; then
    echo -e "${YELLOW}Enter your AI Service URL (Railway):${NC}"
    read -p "https://" AI_INPUT
    AI_SERVICE_URL="https://${AI_INPUT}"
fi

echo ""
echo "Testing endpoints:"
echo "  Frontend: $FRONTEND_URL"
echo "  Backend: $BACKEND_URL"
echo "  AI Service: $AI_SERVICE_URL"
echo ""
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""

# Test counter
PASSED=0
FAILED=0
TOTAL=0

# Function to test endpoint
test_endpoint() {
    local name=$1
    local url=$2
    local expected_code=${3:-200}
    
    TOTAL=$((TOTAL + 1))
    echo -n "Testing $name... "
    
    response_code=$(curl -s -o /dev/null -w "%{http_code}" "$url" --max-time 10)
    
    if [ "$response_code" -eq "$expected_code" ]; then
        echo -e "${GREEN}✓ PASS${NC} (HTTP $response_code)"
        PASSED=$((PASSED + 1))
        return 0
    else
        echo -e "${RED}✗ FAIL${NC} (HTTP $response_code, expected $expected_code)"
        FAILED=$((FAILED + 1))
        return 1
    fi
}

# Test Frontend
echo -e "${YELLOW}Frontend Tests${NC}"
echo "─────────────────"
test_endpoint "Frontend Homepage" "$FRONTEND_URL"
test_endpoint "Frontend Assets" "$FRONTEND_URL/assets"
echo ""

# Test Backend
echo -e "${YELLOW}Backend Tests${NC}"
echo "─────────────────"
test_endpoint "Backend Health" "$BACKEND_URL/health"
echo ""

# Test AI Service
echo -e "${YELLOW}AI Service Tests${NC}"
echo "─────────────────"
test_endpoint "AI Service Health" "$AI_SERVICE_URL/health"
test_endpoint "AI Service Root" "$AI_SERVICE_URL/"
echo ""

# SSL/HTTPS Check
echo -e "${YELLOW}Security Tests${NC}"
echo "─────────────────"

check_https() {
    local name=$1
    local url=$2
    
    TOTAL=$((TOTAL + 1))
    echo -n "Checking HTTPS for $name... "
    
    if [[ $url == https://* ]]; then
        # Try to connect and check SSL
        if curl -s --head "$url" | grep -q "HTTP"; then
            echo -e "${GREEN}✓ PASS${NC}"
            PASSED=$((PASSED + 1))
            return 0
        else
            echo -e "${RED}✗ FAIL${NC} (Cannot connect)"
            FAILED=$((FAILED + 1))
            return 1
        fi
    else
        echo -e "${RED}✗ FAIL${NC} (Not HTTPS)"
        FAILED=$((FAILED + 1))
        return 1
    fi
}

check_https "Frontend" "$FRONTEND_URL"
check_https "Backend" "$BACKEND_URL"
check_https "AI Service" "$AI_SERVICE_URL"
echo ""

# Response Time Tests
echo -e "${YELLOW}Performance Tests${NC}"
echo "─────────────────"

check_response_time() {
    local name=$1
    local url=$2
    local max_time=2
    
    TOTAL=$((TOTAL + 1))
    echo -n "Response time for $name... "
    
    response_time=$(curl -o /dev/null -s -w '%{time_total}' "$url" --max-time 10)
    
    # Convert to milliseconds for display
    ms_time=$(echo "$response_time * 1000" | bc)
    ms_time=${ms_time%.*}
    
    if (( $(echo "$response_time < $max_time" | bc -l) )); then
        echo -e "${GREEN}✓ PASS${NC} (${ms_time}ms)"
        PASSED=$((PASSED + 1))
        return 0
    else
        echo -e "${YELLOW}⚠ SLOW${NC} (${ms_time}ms, target < ${max_time}s)"
        PASSED=$((PASSED + 1))  # Still count as pass, just slow
        return 0
    fi
}

check_response_time "Frontend" "$FRONTEND_URL"
check_response_time "Backend" "$BACKEND_URL/health"
check_response_time "AI Service" "$AI_SERVICE_URL/health"
echo ""

# Summary
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${BLUE}  Test Results Summary${NC}"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""
echo "Total Tests: $TOTAL"
echo -e "Passed: ${GREEN}$PASSED${NC}"
echo -e "Failed: ${RED}$FAILED${NC}"
echo ""

if [ $FAILED -eq 0 ]; then
    echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${GREEN}  ✓ All tests passed!${NC}"
    echo -e "${GREEN}  Your deployment is healthy!${NC}"
    echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo ""
    echo "🎉 Congratulations! Your Pocket Tutor app is live!"
    echo ""
    echo "Next steps:"
    echo "1. Test user signup at: $FRONTEND_URL"
    echo "2. Set up monitoring (see DEPLOYMENT.md)"
    echo "3. Share your URL with users!"
    echo ""
    exit 0
else
    echo -e "${RED}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${RED}  ✗ Some tests failed${NC}"
    echo -e "${RED}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo ""
    echo "Troubleshooting:"
    echo "1. Check deployment logs in respective dashboards"
    echo "2. Verify environment variables are set correctly"
    echo "3. Ensure services finished deploying"
    echo "4. See DEPLOYMENT.md for detailed troubleshooting"
    echo ""
    exit 1
fi
