# Marketplace Skills Integration

## Integrated Marketplace Skills for Signal Lab

### 1. Database Skill (Prisma Expert)
**Purpose**: Advanced database operations and optimizations
**Integration**: Handles all Prisma schema design, migrations, and query optimizations

**Usage**:
- Schema design for new features
- Query performance optimization
- Index recommendations
- Migration strategies

**Benefits for Signal Lab**:
- Optimized scenario storage
- Efficient metrics aggregation
- Proper indexing for time-series data

### 2. API Design Skill (OpenAPI Specialist)
**Purpose**: RESTful API design and documentation
**Integration**: Generates OpenAPI specs and ensures API consistency

**Usage**:
- API endpoint design
- Request/response validation
- API versioning strategy
- Swagger documentation

**Benefits for Signal Lab**:
- Consistent API patterns
- Auto-generated API documentation
- Type-safe client generation

### 3. Performance Optimization Skill
**Purpose**: Identify and fix performance bottlenecks
**Integration**: Analyzes code for performance issues

**Usage**:
- Bundle size optimization
- Database query analysis
- Caching strategies
- Memory leak detection

**Benefits for Signal Lab**:
- Faster scenario execution
- Optimized dashboard loading
- Reduced resource consumption

### 4. Security Audit Skill
**Purpose**: Security vulnerability scanning and fixes
**Integration**: Continuous security assessment

**Usage**:
- Dependency vulnerability scanning
- OWASP compliance checks
- Authentication/authorization review
- Secret management

**Benefits for Signal Lab**:
- Secure metric endpoints
- Protected configuration
- Safe error handling

### 5. Docker Optimization Skill
**Purpose**: Container optimization and best practices
**Integration**: Improves Docker configurations

**Usage**:
- Multi-stage build optimization
- Layer caching strategies
- Security scanning
- Size reduction

**Benefits for Signal Lab**:
- Smaller container images
- Faster deployment
- Better resource utilization

### 6. Monitoring & Alerting Skill
**Purpose**: Advanced observability configurations
**Integration**: Enhances Prometheus/Grafana setup

**Usage**:
- Alert rule creation
- Dashboard optimization
- SLI/SLO definition
- Anomaly detection

**Benefits for Signal Lab**:
- Proactive issue detection
- Better visibility
- Automated alerting

## Skill Activation Commands

### Database Optimization
```bash
cursor-skill activate prisma-expert
# Analyzes current schema and suggests optimizations
# Creates missing indexes
# Optimizes slow queries
```

### API Documentation
```bash
cursor-skill activate openapi-specialist
# Generates OpenAPI spec from NestJS controllers
# Creates Postman collection
# Updates API documentation
```

### Performance Audit
```bash
cursor-skill activate performance-optimizer
# Runs lighthouse audit
# Analyzes bundle size
# Profiles database queries
# Suggests optimizations
```

### Security Scan
```bash
cursor-skill activate security-auditor
# Scans dependencies for vulnerabilities
# Reviews authentication implementation
# Checks for security headers
# Validates input sanitization
```

### Docker Optimization
```bash
cursor-skill activate docker-optimizer
# Analyzes Dockerfiles
# Reduces image sizes
# Implements best practices
# Sets up BuildKit optimizations
```

### Monitoring Setup
```bash
cursor-skill activate monitoring-expert
# Creates Grafana dashboards
# Sets up Prometheus alerts
# Configures log aggregation
# Implements distributed tracing
```

## Skill Composition Example

Combining multiple skills for a complex task:

```typescript
// Task: Add new feature with full observability
async function addFeatureWithObservability(feature: FeatureSpec) {
  // 1. Database design
  const schema = await skills.database.designSchema(feature);

  // 2. API design
  const api = await skills.api.designEndpoints(feature);

  // 3. Security review
  const security = await skills.security.review({ schema, api });

  // 4. Performance baseline
  const baseline = await skills.performance.measure();

  // 5. Implementation
  const implementation = await implement(feature, { schema, api, security });

  // 6. Monitoring setup
  const monitoring = await skills.monitoring.setup(feature);

  // 7. Performance comparison
  const performance = await skills.performance.compare(baseline);

  return {
    implementation,
    monitoring,
    performance,
    documentation: await generateDocs({ api, monitoring }),
  };
}
```

## Skill Configuration

Each skill can be configured in `.cursor/skills/config.json`:

```json
{
  "marketplace_skills": {
    "prisma-expert": {
      "enabled": true,
      "auto_activate": ["*.prisma", "migrations/*"],
      "preferences": {
        "index_strategy": "aggressive",
        "migration_style": "expand_only"
      }
    },
    "openapi-specialist": {
      "enabled": true,
      "auto_activate": ["*controller.ts"],
      "preferences": {
        "spec_version": "3.1.0",
        "include_examples": true
      }
    },
    "performance-optimizer": {
      "enabled": true,
      "thresholds": {
        "bundle_size": "500kb",
        "query_time": "100ms",
        "memory_limit": "512mb"
      }
    },
    "security-auditor": {
      "enabled": true,
      "scan_frequency": "pre_commit",
      "severity_threshold": "moderate"
    },
    "docker-optimizer": {
      "enabled": true,
      "target_size": "minimal",
      "cache_strategy": "aggressive"
    },
    "monitoring-expert": {
      "enabled": true,
      "dashboard_style": "detailed",
      "alert_sensitivity": "balanced"
    }
  }
}
```

## Skill Metrics

Track skill usage and effectiveness:

```typescript
interface SkillMetrics {
  skill: string;
  invocations: number;
  avgExecutionTime: number;
  successRate: number;
  tokensSaved: number;
  issuesFound: number;
  issuesFixed: number;
}

// Example metrics for Signal Lab project
const metrics: SkillMetrics[] = [
  {
    skill: "prisma-expert",
    invocations: 15,
    avgExecutionTime: 3.2,
    successRate: 0.95,
    tokensSaved: 5000,
    issuesFound: 3,
    issuesFixed: 3
  },
  {
    skill: "security-auditor",
    invocations: 8,
    avgExecutionTime: 5.1,
    successRate: 1.0,
    tokensSaved: 2000,
    issuesFound: 2,
    issuesFixed: 2
  }
];
```