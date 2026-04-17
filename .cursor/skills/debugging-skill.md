# Debugging Skill

## Purpose
Efficiently debug and troubleshoot issues in the Signal Lab application using observability tools and debugging techniques.

## Debug Workflows

### 1. Frontend Debugging

#### Browser DevTools
```javascript
// Add breakpoints in code
debugger;

// Conditional debugging
if (scenario.status === 'failed') {
  debugger;
}

// Console methods for debugging
console.table(scenarios);
console.group('Scenario Execution');
console.time('API Call');
// ... code
console.timeEnd('API Call');
console.groupEnd();
```

#### React DevTools
- Inspect component props and state
- Track component re-renders
- Profile performance issues

#### Network Debugging
```javascript
// Log all API calls
axios.interceptors.request.use(request => {
  console.log('Starting Request:', request);
  return request;
});

axios.interceptors.response.use(
  response => {
    console.log('Response:', response);
    return response;
  },
  error => {
    console.error('Error:', error);
    return Promise.reject(error);
  }
);
```

### 2. Backend Debugging

#### NestJS Debug Mode
```bash
# Start in debug mode
npm run start:debug

# Attach debugger in VS Code
# Use launch.json configuration
```

#### Logging Strategy
```typescript
// Add detailed logging
this.logger.debug('Processing scenario', {
  scenarioId,
  type,
  timestamp: new Date(),
  context: this.constructor.name,
});

// Log with levels
if (process.env.NODE_ENV === 'development') {
  this.logger.debug('Detailed debug info', data);
}
```

### 3. Database Debugging

#### Prisma Query Logging
```typescript
// Enable query logging in prisma.service.ts
const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'],
});

// Or programmatically
prisma.$on('query', (e) => {
  console.log('Query: ' + e.query);
  console.log('Duration: ' + e.duration + 'ms');
});
```

#### Database Inspection
```sql
-- Check running queries
SELECT pid, now() - pg_stat_activity.query_start AS duration, query
FROM pg_stat_activity
WHERE state = 'active'
ORDER BY duration DESC;

-- Check table sizes
SELECT
  schemaname AS table_schema,
  tablename AS table_name,
  pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size
FROM pg_tables
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;
```

### 4. Container Debugging

#### Docker Commands
```bash
# View logs
docker compose logs -f backend
docker compose logs --tail=100 postgres

# Execute commands in container
docker compose exec backend sh
docker compose exec postgres psql -U signallab -d signallab

# Inspect container
docker compose exec backend npm list
docker compose exec backend cat /proc/1/status
```

### 5. Observability Debugging

#### Prometheus Queries
```promql
# Find missing metrics
up{job="backend"}

# Check metric values
signal_lab_scenarios_total{type="system_error"}

# Debug cardinality issues
count by (__name__)({__name__=~"signal_lab.*"})
```

#### Loki Log Queries
```logql
# Find errors
{app="signal-lab-backend"} |= "error" |= "scenario"

# Trace request flow
{app="signal-lab-backend"} |= "scenarioId=abc123"

# Performance issues
{app="signal-lab-backend"} |> "duration" |> regexp `duration=(?P<duration>\d+)` | duration > 1000
```

#### Grafana Dashboard Debugging
- Check datasource connectivity
- Verify query syntax
- Use query inspector for raw data
- Check variable definitions

## Common Issues & Solutions

### Issue: API returns 500
```typescript
// Add global exception filter
@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    console.error('Unhandled exception:', exception);
    // Log full stack trace
  }
}
```

### Issue: Memory Leak
```javascript
// Monitor memory usage
setInterval(() => {
  const used = process.memoryUsage();
  console.log('Memory Usage:', {
    rss: `${Math.round(used.rss / 1024 / 1024)} MB`,
    heapTotal: `${Math.round(used.heapTotal / 1024 / 1024)} MB`,
    heapUsed: `${Math.round(used.heapUsed / 1024 / 1024)} MB`,
  });
}, 10000);
```

### Issue: Slow Queries
```typescript
// Add query timing
const start = Date.now();
const result = await prisma.scenario.findMany();
const duration = Date.now() - start;
if (duration > 1000) {
  this.logger.warn(`Slow query detected: ${duration}ms`);
}
```

## Debug Checklist
- [ ] Check application logs
- [ ] Verify environment variables
- [ ] Inspect network requests
- [ ] Check database connectivity
- [ ] Verify service health endpoints
- [ ] Review error tracking (Sentry)
- [ ] Check metrics (Prometheus)
- [ ] Analyze logs (Loki/Grafana)