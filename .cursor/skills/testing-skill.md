# Testing Skill

## Purpose
Implement comprehensive testing strategies for Signal Lab application to ensure reliability and maintainability.

## Test Types

### Unit Tests (Backend)
```typescript
// Example: scenarios.service.spec.ts
describe('ScenariosService', () => {
  let service: ScenariosService;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        ScenariosService,
        {
          provide: PrismaService,
          useValue: {
            scenario: {
              create: jest.fn(),
              findMany: jest.fn(),
            },
          },
        },
      ],
    }).compile();

    service = module.get<ScenariosService>(ScenariosService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should create a scenario', async () => {
    const mockScenario = { id: '1', name: 'test', type: 'system_error' };
    jest.spyOn(prisma.scenario, 'create').mockResolvedValue(mockScenario);

    const result = await service.runScenario('test', 'system_error');
    expect(result).toEqual(mockScenario);
  });
});
```

### Integration Tests (API)
```typescript
// Example: app.e2e-spec.ts
describe('Scenarios API', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/api/scenarios/run (POST)', () => {
    return request(app.getHttpServer())
      .post('/api/scenarios/run')
      .send({ name: 'test', type: 'system_error' })
      .expect(201)
      .expect((res) => {
        expect(res.body).toHaveProperty('id');
        expect(res.body.status).toBe('running');
      });
  });
});
```

### Component Tests (Frontend)
```typescript
// Example: ScenarioForm.test.tsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

describe('ScenarioForm', () => {
  it('submits scenario correctly', async () => {
    const queryClient = new QueryClient();

    render(
      <QueryClientProvider client={queryClient}>
        <ScenarioForm />
      </QueryClientProvider>
    );

    fireEvent.change(screen.getByLabelText('Scenario Name'), {
      target: { value: 'Test Scenario' },
    });

    fireEvent.click(screen.getByText('Run Scenario'));

    await waitFor(() => {
      expect(screen.getByText('Scenario started successfully!')).toBeInTheDocument();
    });
  });
});
```

## Test Commands

```bash
# Backend tests
cd backend
npm test                  # Run all tests
npm run test:watch       # Watch mode
npm run test:cov         # Coverage report
npm run test:e2e         # E2E tests

# Frontend tests
cd frontend
npm test                 # Run all tests
npm run test:watch      # Watch mode
npm run test:coverage   # Coverage report
```

## Testing Best Practices

1. **Follow AAA Pattern**: Arrange, Act, Assert
2. **Mock External Dependencies**: Database, APIs, services
3. **Test Edge Cases**: Null values, empty arrays, errors
4. **Use Descriptive Test Names**: Should describe what is being tested
5. **Keep Tests Independent**: No shared state between tests
6. **Test User Behavior**: Not implementation details
7. **Maintain Test Data**: Use factories or fixtures

## Common Testing Patterns

### Mock Prisma
```typescript
const prismaMock = {
  scenario: {
    create: jest.fn(),
    findMany: jest.fn(),
    update: jest.fn(),
  },
};
```

### Mock API Calls
```typescript
jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;
mockedAxios.get.mockResolvedValue({ data: mockData });
```

### Test Async Operations
```typescript
it('handles async operations', async () => {
  const promise = service.asyncOperation();
  await expect(promise).resolves.toBe(expectedValue);
});
```

## Coverage Goals
- Unit Tests: 80% coverage
- Integration Tests: Critical paths covered
- E2E Tests: Main user journeys