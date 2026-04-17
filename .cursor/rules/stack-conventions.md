# Stack Conventions and Rules

## Required Stack
- **Frontend**: Next.js 14+ with App Router, TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui components only
- **State Management**: TanStack Query for server state
- **Forms**: React Hook Form
- **Backend**: NestJS with modular architecture
- **Database**: PostgreSQL with Prisma ORM
- **Observability**: Prometheus metrics, Loki logs, Sentry errors, Grafana dashboards

## Code Conventions

### TypeScript
- Always use TypeScript with strict mode
- Define explicit types for all function parameters and returns
- Use interfaces for object shapes, types for unions/primitives

### React/Next.js
- Use functional components with hooks
- Implement error boundaries for production resilience
- Use server components by default, client components only when needed
- Keep components small and focused (single responsibility)

### NestJS
- Follow module-based architecture
- Use dependency injection consistently
- Implement DTOs for all API endpoints
- Add OpenAPI/Swagger decorators

### Database
- All database operations through Prisma
- Use migrations for schema changes
- Never use raw SQL unless absolutely necessary

## Security
- Never commit secrets or API keys
- Use environment variables for configuration
- Validate all user inputs
- Implement rate limiting on API endpoints
- Use CORS appropriately

## Testing
- Write unit tests for business logic
- Integration tests for API endpoints
- Use Jest for backend, React Testing Library for frontend

## Performance
- Implement caching strategies
- Use database indexes appropriately
- Lazy load components when possible
- Optimize images and assets

## Error Handling
- Always handle errors gracefully
- Log errors with appropriate context
- Return meaningful error messages to users
- Never expose internal errors to clients