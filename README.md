# Signal Lab - Observability Playground

A comprehensive observability playground with AI-powered development layer for testing metrics, logs, and error tracking.

## Quick Start

```bash
# Clone and setup
git clone <repository>
cd signal-lab

# Install dependencies
cd backend && npm install
cd ../frontend && npm install

# Start everything with Docker Compose
docker compose up -d

# Run database migrations
cd backend && npx prisma migrate dev

# Access the application
open http://localhost:3000
```

## Architecture Overview

```
┌─────────────────────────────────────────────────────┐
│                    Signal Lab UI                     │
│              (Next.js + shadcn/ui + TW)              │
└─────────────────────────┬───────────────────────────┘
                          │
┌─────────────────────────┴───────────────────────────┐
│                   NestJS API                         │
│         Scenarios • Metrics • Logging                │
└─────────────────────────┬───────────────────────────┘
                          │
        ┌─────────────────┼─────────────────┐
        ▼                 ▼                 ▼
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│  PostgreSQL  │ │  Prometheus  │ │     Loki     │
│   (Prisma)   │ │   (Metrics)  │ │    (Logs)    │
└──────────────┘ └──────────────┘ └──────────────┘
                          │
                  ┌───────┴───────┐
                  │    Grafana    │
                  │  Dashboards   │
                  └───────────────┘
```

## Features

### Scenario Execution
- **System Error**: Simulates system failures and recovery
- **High Load**: Generates high-throughput metrics
- **Slow Response**: Tests latency tracking
- **Data Processing**: Simulates batch processing with errors
- **API Call**: Tests various HTTP status codes

### Observability Stack
- **Metrics**: Prometheus with custom business metrics
- **Logging**: Structured logging with Loki
- **Errors**: Sentry integration for error tracking
- **Dashboards**: Pre-configured Grafana dashboards
- **Tracing**: Request correlation IDs

### AI Development Layer
- **Custom Skills**: Observability, testing, and debugging skills
- **Rules**: Stack conventions and guardrails
- **Commands**: Automated setup, testing, and deployment
- **Hooks**: Pre-commit and post-merge automation
- **Orchestrator**: Multi-agent task decomposition

## Access Points

| Service | URL | Credentials |
|---------|-----|-------------|
| Application | http://localhost:3000 | - |
| API | http://localhost:3001 | - |
| Grafana | http://localhost:3002 | admin/admin |
| Prometheus | http://localhost:9090 | - |
| Loki | http://localhost:3100 | - |

## Development

### Project Structure
```
signal-lab/
├── frontend/           # Next.js application
│   ├── app/           # App router pages
│   ├── components/    # UI components (shadcn)
│   └── lib/          # Utilities
├── backend/           # NestJS API
│   ├── src/          # Source code
│   │   ├── scenarios/ # Scenario logic
│   │   ├── metrics/   # Prometheus metrics
│   │   └── logger/    # Logging service
│   └── prisma/       # Database schema
├── .cursor/          # AI development layer
│   ├── skills/       # Custom skills
│   ├── rules/        # Conventions
│   ├── commands/     # Automation
│   └── hooks/        # Git hooks
└── docker-compose.yml # Infrastructure
```

### Commands

```bash
# Development
npm run dev           # Start development servers
npm test             # Run tests
npm run build        # Build for production

# Database
npx prisma studio    # Open Prisma Studio
npx prisma migrate dev # Run migrations
npx prisma generate  # Generate client

# Docker
docker compose up -d  # Start services
docker compose down   # Stop services
docker compose logs -f # View logs
```

## Testing

### Manual Testing Flow

1. **Start the application**
   ```bash
   docker compose up -d
   ```

2. **Run a scenario**
   - Open http://localhost:3000
   - Select scenario type (e.g., "System Error")
   - Enter scenario name
   - Click "Run Scenario"

3. **Verify metrics**
   - Open http://localhost:9090
   - Query: `signal_lab_scenarios_total`

4. **Check logs**
   - Open http://localhost:3002 (Grafana)
   - Navigate to Explore > Loki
   - Query: `{app="signal-lab-backend"}`

5. **View dashboard**
   - In Grafana, go to Dashboards
   - Open "Signal Lab Dashboard"

### Automated Testing
```bash
# Run all tests
bash .cursor/commands/test-run.sh

# Backend tests only
cd backend && npm test

# Frontend tests only
cd frontend && npm test
```

## Deployment

### Production Deployment
```bash
# Build and deploy
bash .cursor/commands/deploy.sh

# Or manually with Docker Compose
docker compose -f docker-compose.yml up -d
```

### Environment Variables

**Backend (.env)**
```env
DATABASE_URL=postgresql://user:pass@localhost:5432/signallab
SENTRY_DSN=your_sentry_dsn_here
PORT=3001
NODE_ENV=production
LOKI_URL=http://loki:3100
```

**Frontend (.env.local)**
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## AI Development Layer

### Skills
- **Observability Skill**: Implement metrics, logging, tracing
- **Testing Skill**: Comprehensive testing strategies
- **Debugging Skill**: Troubleshooting workflows
- **Orchestrator Skill**: Multi-agent task execution

### Commands
- `setup-dev`: Initialize development environment
- `test-all`: Run complete test suite
- `deploy-production`: Deploy to production

### Hooks
- **pre-commit**: Code quality checks
- **post-merge**: Dependency updates

## Troubleshooting

### Common Issues

**Database connection failed**
```bash
docker compose restart postgres
cd backend && npx prisma migrate reset
```

**Port already in use**
```bash
lsof -i :3000  # Find process
kill -9 <PID>  # Kill process
```

**Metrics not showing**
```bash
# Check Prometheus targets
curl http://localhost:9090/api/v1/targets

# Verify metrics endpoint
curl http://localhost:3001/metrics
```

**Logs not appearing**
```bash
# Check Loki status
curl http://localhost:3100/ready

# Verify log shipping
docker compose logs backend | grep -i loki
```

## Contributing

1. Follow the conventions in `.cursor/rules/`
2. Run pre-commit checks
3. Write tests for new features
4. Update documentation
5. Use semantic commit messages

## License

MIT