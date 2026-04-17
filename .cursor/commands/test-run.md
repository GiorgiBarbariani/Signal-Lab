# Test Run Command

## Command: `test-all`

## Purpose
Run all tests across the application to ensure quality and catch regressions.

## Test Execution Flow

```bash
#!/bin/bash

echo "=== Signal Lab Test Suite ==="
echo ""

# 1. Backend Unit Tests
echo "Running backend unit tests..."
cd backend
npm test
BACKEND_TEST_EXIT=$?

# 2. Backend E2E Tests
echo "Running backend E2E tests..."
npm run test:e2e
BACKEND_E2E_EXIT=$?

# 3. Frontend Tests
echo "Running frontend tests..."
cd ../frontend
npm test -- --watchAll=false
FRONTEND_TEST_EXIT=$?

# 4. Type Checking
echo "Running TypeScript checks..."
cd ../backend
npx tsc --noEmit
BACKEND_TS_EXIT=$?

cd ../frontend
npx tsc --noEmit
FRONTEND_TS_EXIT=$?

# 5. Linting
echo "Running linters..."
cd ../backend
npm run lint
BACKEND_LINT_EXIT=$?

# 6. Database Tests
echo "Testing database migrations..."
npx prisma migrate diff \
  --from-empty \
  --to-schema-datamodel prisma/schema.prisma \
  --script
DB_TEST_EXIT=$?

# Summary
echo ""
echo "=== Test Results ==="
echo "Backend Unit Tests: $([ $BACKEND_TEST_EXIT -eq 0 ] && echo '✅ PASS' || echo '❌ FAIL')"
echo "Backend E2E Tests: $([ $BACKEND_E2E_EXIT -eq 0 ] && echo '✅ PASS' || echo '❌ FAIL')"
echo "Frontend Tests: $([ $FRONTEND_TEST_EXIT -eq 0 ] && echo '✅ PASS' || echo '❌ FAIL')"
echo "Backend TypeScript: $([ $BACKEND_TS_EXIT -eq 0 ] && echo '✅ PASS' || echo '❌ FAIL')"
echo "Frontend TypeScript: $([ $FRONTEND_TS_EXIT -eq 0 ] && echo '✅ PASS' || echo '❌ FAIL')"
echo "Backend Lint: $([ $BACKEND_LINT_EXIT -eq 0 ] && echo '✅ PASS' || echo '❌ FAIL')"
echo "Database Schema: $([ $DB_TEST_EXIT -eq 0 ] && echo '✅ PASS' || echo '❌ FAIL')"

# Exit with error if any test failed
if [ $BACKEND_TEST_EXIT -ne 0 ] || \
   [ $BACKEND_E2E_EXIT -ne 0 ] || \
   [ $FRONTEND_TEST_EXIT -ne 0 ] || \
   [ $BACKEND_TS_EXIT -ne 0 ] || \
   [ $FRONTEND_TS_EXIT -ne 0 ] || \
   [ $BACKEND_LINT_EXIT -ne 0 ] || \
   [ $DB_TEST_EXIT -ne 0 ]; then
    exit 1
fi

echo ""
echo "All tests passed! ✅"
```

## Quick Test Commands

### Backend Only
```bash
cd backend
npm test -- --coverage
```

### Frontend Only
```bash
cd frontend
npm test -- --coverage --watchAll=false
```

### Integration Tests Only
```bash
# Start services
docker compose up -d

# Run integration tests
cd backend
npm run test:e2e
```

### Watch Mode for Development
```bash
# Backend watch
cd backend
npm run test:watch

# Frontend watch (in another terminal)
cd frontend
npm test
```

## Test Coverage Requirements

- Backend Unit: 80% coverage
- Frontend Components: 70% coverage
- API Endpoints: 100% coverage
- Critical paths: 100% E2E coverage

## Pre-commit Testing

Add to `.git/hooks/pre-commit`:
```bash
#!/bin/bash
npm run test --prefix backend -- --passWithNoTests
npm run test --prefix frontend -- --watchAll=false --passWithNoTests
```

## CI/CD Integration

```yaml
# .github/workflows/test.yml
name: Test Suite
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: cd backend && npm ci
      - run: cd frontend && npm ci
      - run: cd backend && npm test
      - run: cd frontend && npm test -- --watchAll=false
```