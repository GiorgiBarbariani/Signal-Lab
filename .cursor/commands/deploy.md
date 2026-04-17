# Deploy Command

## Command: `deploy-production`

## Purpose
Deploy Signal Lab to production environment with full observability stack.

## Deployment Steps

```bash
#!/bin/bash

echo "=== Signal Lab Production Deployment ==="
echo ""

# 1. Pre-deployment checks
echo "Running pre-deployment checks..."

# Check environment variables
if [ -z "$SENTRY_DSN" ]; then
    echo "Warning: SENTRY_DSN not set"
fi

# Run tests
echo "Running test suite..."
bash .cursor/commands/test-run.sh
if [ $? -ne 0 ]; then
    echo "❌ Tests failed. Aborting deployment."
    exit 1
fi

# 2. Build applications
echo "Building applications..."

# Build backend
cd backend
npm run build
docker build -t signal-lab-backend:latest .

# Build frontend
cd ../frontend
npm run build
docker build -t signal-lab-frontend:latest .

# 3. Database migrations
echo "Running database migrations..."
cd ../backend
npx prisma migrate deploy

# 4. Deploy with Docker Compose
echo "Deploying services..."
cd ..
docker compose -f docker-compose.yml up -d

# 5. Health checks
echo "Running health checks..."
sleep 30

# Check backend
curl -f http://localhost:3001/health || {
    echo "❌ Backend health check failed"
    exit 1
}

# Check frontend
curl -f http://localhost:3000 || {
    echo "❌ Frontend health check failed"
    exit 1
}

# Check Prometheus
curl -f http://localhost:9090/-/ready || {
    echo "❌ Prometheus health check failed"
    exit 1
}

# Check Grafana
curl -f http://localhost:3002/api/health || {
    echo "❌ Grafana health check failed"
    exit 1
}

# 6. Smoke tests
echo "Running smoke tests..."

# Create a test scenario
curl -X POST http://localhost:3001/api/scenarios/run \
    -H "Content-Type: application/json" \
    -d '{"name":"deployment-test","type":"system_error"}'

# Check metrics
sleep 5
curl -s http://localhost:3001/metrics | grep -q "signal_lab_scenarios_total" || {
    echo "❌ Metrics not available"
    exit 1
}

echo ""
echo "✅ Deployment completed successfully!"
echo ""
echo "Access points:"
echo "- Application: http://localhost:3000"
echo "- API: http://localhost:3001"
echo "- Grafana: http://localhost:3002 (admin/admin)"
echo "- Prometheus: http://localhost:9090"
```

## Production Configuration

### Environment Variables
```env
# Production .env
NODE_ENV=production
DATABASE_URL=postgresql://user:pass@db:5432/signallab
SENTRY_DSN=https://your-sentry-dsn@sentry.io/project
LOKI_URL=http://loki:3100
```

### Docker Compose Override
```yaml
# docker-compose.prod.yml
version: '3.8'

services:
  backend:
    restart: always
    environment:
      NODE_ENV: production
    deploy:
      replicas: 2
      resources:
        limits:
          cpus: '0.5'
          memory: 512M

  frontend:
    restart: always
    environment:
      NODE_ENV: production
    deploy:
      replicas: 2

  postgres:
    volumes:
      - /data/postgres:/var/lib/postgresql/data
    deploy:
      resources:
        limits:
          cpus: '1'
          memory: 1G
```

## Rollback Procedure

```bash
#!/bin/bash

# 1. Backup current state
docker compose exec postgres pg_dump -U signallab signallab > backup_$(date +%Y%m%d_%H%M%S).sql

# 2. Stop current deployment
docker compose down

# 3. Restore previous version
docker compose up -d --force-recreate

# 4. Verify rollback
curl -f http://localhost:3001/health || echo "Rollback verification failed"
```

## Monitoring Post-Deployment

1. Check Grafana dashboards for anomalies
2. Monitor error rates in Sentry
3. Review application logs in Loki
4. Verify database performance
5. Check API response times

## Deployment Checklist

- [ ] All tests passing
- [ ] Environment variables configured
- [ ] Database backup created
- [ ] Docker images built
- [ ] Health checks passing
- [ ] Smoke tests completed
- [ ] Monitoring verified
- [ ] Documentation updated