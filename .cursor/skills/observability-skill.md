# Observability Skill

## Purpose
Implement comprehensive observability for debugging and monitoring Signal Lab application.

## Capabilities
- Add Prometheus metrics to track application behavior
- Configure structured logging with Loki
- Set up error tracking with Sentry
- Create Grafana dashboards for visualization
- Implement distributed tracing

## Implementation Guide

### Adding Metrics
```typescript
// In any service
constructor(private metrics: MetricsService) {}

// Track custom metrics
this.metrics.incrementCounter('feature_usage', { feature: 'scenario_run' });
this.metrics.recordDuration('operation_duration', duration, { operation: 'data_processing' });
```

### Structured Logging
```typescript
// Use LoggerService
this.logger.log('Operation started', {
  userId,
  operation: 'scenario_execution',
  metadata: { scenarioType, timestamp }
});
```

### Error Tracking
```typescript
// Automatic Sentry integration
Sentry.captureException(error, {
  tags: { module: 'scenarios', severity: 'high' },
  extra: { scenarioId, userId }
});
```

## Dashboard Queries

### Prometheus Queries
- Rate of scenarios: `rate(signal_lab_scenarios_total[5m])`
- Error rate: `rate(signal_lab_errors_total[5m])`
- P95 latency: `histogram_quantile(0.95, rate(signal_lab_scenario_duration_seconds_bucket[5m]))`

### Loki Queries
- Application errors: `{app="signal-lab-backend"} |= "error"`
- Slow queries: `{app="signal-lab-backend"} |> "duration" > 1000`

## Best Practices
1. Use consistent metric naming: `<namespace>_<metric>_<unit>`
2. Add relevant labels but avoid high cardinality
3. Log at appropriate levels (debug, info, warn, error)
4. Include correlation IDs for request tracing
5. Set up alerts for critical metrics

## Common Issues & Solutions
- **High cardinality metrics**: Use bounded label values
- **Missing logs**: Check Loki connection and log levels
- **Dashboard not updating**: Verify Prometheus scrape config
- **Sentry not reporting**: Check DSN and network connectivity