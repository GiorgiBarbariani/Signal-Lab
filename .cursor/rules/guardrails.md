# Guardrails

## NEVER DO
- ❌ Never use jQuery or other legacy libraries
- ❌ Never commit node_modules or .env files
- ❌ Never use var, always use const/let
- ❌ Never use any type without justification
- ❌ Never bypass TypeScript errors with @ts-ignore
- ❌ Never store sensitive data in localStorage
- ❌ Never use eval() or dangerouslySetInnerHTML without sanitization
- ❌ Never make synchronous API calls
- ❌ Never mutate state directly

## ALWAYS DO
- ✅ Always validate environment variables on startup
- ✅ Always use semantic HTML elements
- ✅ Always handle loading and error states in UI
- ✅ Always use parameterized queries (Prisma handles this)
- ✅ Always implement proper logging
- ✅ Always use HTTPS in production
- ✅ Always sanitize user inputs
- ✅ Always use atomic commits with clear messages
- ✅ Always document complex logic

## Architecture Boundaries
- Frontend must never directly access database
- All API calls must go through the NestJS backend
- Business logic belongs in services, not controllers
- Database queries only through Prisma service
- Observability must be non-invasive to business logic

## Dependencies
- Check package.json before adding new dependencies
- Prefer well-maintained packages with recent updates
- Avoid packages with security vulnerabilities
- Keep dependencies up to date

## Code Review Checklist
- [ ] No hardcoded values
- [ ] No console.log in production code
- [ ] Error handling implemented
- [ ] TypeScript types properly defined
- [ ] Tests written for new features
- [ ] Documentation updated
- [ ] Performance impact considered
- [ ] Security implications reviewed