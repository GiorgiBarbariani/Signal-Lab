# Development Setup Command

## Command: `setup-dev`

## Purpose
Initialize the complete development environment for Signal Lab with all services running.

## Steps

```bash
# 1. Install dependencies
echo "Installing backend dependencies..."
cd backend && npm install

echo "Installing frontend dependencies..."
cd ../frontend && npm install

# 2. Setup database
echo "Setting up database..."
cd ../backend
npx prisma generate
npx prisma migrate dev --name init

# 3. Start all services
echo "Starting Docker services..."
cd ..
docker compose up -d postgres prometheus grafana loki

# 4. Wait for services to be ready
echo "Waiting for services..."
sleep 10

# 5. Start development servers
echo "Starting development servers..."

# Terminal 1 - Backend
cd backend
npm run start:dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

## Verification Steps

1. **Frontend**: http://localhost:3000
2. **Backend API**: http://localhost:3001
3. **Prometheus**: http://localhost:9090
4. **Grafana**: http://localhost:3002 (admin/admin)
5. **Loki**: http://localhost:3100/ready

## Environment Variables

Create `.env` files:

**backend/.env**
```env
DATABASE_URL="postgresql://signallab:signallab123@localhost:5432/signallab"
PORT=3001
SENTRY_DSN=""
NODE_ENV=development
LOKI_URL=http://localhost:3100
```

**frontend/.env.local**
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## Troubleshooting

### Database connection issues
```bash
# Check if PostgreSQL is running
docker compose ps postgres
docker compose logs postgres

# Recreate database
docker compose down postgres
docker compose up -d postgres
cd backend && npx prisma migrate reset
```

### Port conflicts
```bash
# Check what's using the ports
lsof -i :3000  # Frontend
lsof -i :3001  # Backend
lsof -i :5432  # PostgreSQL
lsof -i :9090  # Prometheus
lsof -i :3002  # Grafana
```

### Clean restart
```bash
# Stop everything
docker compose down
pkill -f "node"

# Clean build artifacts
rm -rf backend/dist
rm -rf frontend/.next

# Restart
docker compose up -d
cd backend && npm run start:dev
# In new terminal
cd frontend && npm run dev
```