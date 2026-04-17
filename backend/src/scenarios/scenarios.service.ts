import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MetricsService } from '../metrics/metrics.service';
import { LoggerService } from '../logger/logger.service';
import * as Sentry from '@sentry/node';

@Injectable()
export class ScenariosService {
  constructor(
    private prisma: PrismaService,
    private metrics: MetricsService,
    private logger: LoggerService,
  ) {}

  async runScenario(name: string, type: string) {
    const startTime = Date.now();

    const scenario = await this.prisma.scenario.create({
      data: {
        name,
        type,
        status: 'running',
      },
    });

    this.logger.log(`Starting scenario: ${name} (${type})`, {
      scenarioId: scenario.id,
    });

    this.metrics.setActiveScenarios(type, 1);

    try {
      const result = await this.executeScenario(type, name);

      const duration = (Date.now() - startTime) / 1000;

      await this.prisma.scenario.update({
        where: { id: scenario.id },
        data: {
          status: 'completed',
          result: result as any,
          completedAt: new Date(),
        },
      });

      this.metrics.incrementScenario(type, 'success');
      this.metrics.recordDuration(type, duration);
      this.logger.log(`Scenario completed: ${name}`, {
        scenarioId: scenario.id,
        duration,
      });

      return scenario;
    } catch (error) {
      const duration = (Date.now() - startTime) / 1000;

      await this.prisma.scenario.update({
        where: { id: scenario.id },
        data: {
          status: 'failed',
          errors: { message: error.message, stack: error.stack } as any,
          completedAt: new Date(),
        },
      });

      this.metrics.incrementScenario(type, 'failed');
      this.metrics.incrementError(type, 'high');
      this.metrics.recordDuration(type, duration);

      this.logger.error(`Scenario failed: ${name}`, error, {
        scenarioId: scenario.id,
      });

      Sentry.captureException(error, {
        tags: {
          scenario: name,
          type,
        },
      });

      throw error;
    } finally {
      this.metrics.setActiveScenarios(type, 0);
    }
  }

  private async executeScenario(type: string, name: string) {
    switch (type) {
      case 'system_error':
        return this.simulateSystemError();
      case 'high_load':
        return this.simulateHighLoad();
      case 'slow_response':
        return this.simulateSlowResponse();
      case 'data_processing':
        return this.simulateDataProcessing();
      case 'api_call':
        return this.simulateApiCall();
      default:
        return this.simulateBasicScenario(name);
    }
  }

  private async simulateSystemError() {
    this.logger.warn('Simulating system error');

    if (Math.random() > 0.5) {
      throw new Error('Simulated system error: Database connection failed');
    }

    return {
      status: 'degraded',
      message: 'System recovered from error',
      timestamp: new Date(),
    };
  }

  private async simulateHighLoad() {
    this.logger.info('Simulating high load scenario');

    const iterations = 1000;
    const results = [];

    for (let i = 0; i < iterations; i++) {
      this.metrics.incrementScenario('high_load_iteration', 'running');
      await new Promise(resolve => setTimeout(resolve, Math.random() * 10));
      results.push({
        iteration: i,
        responseTime: Math.random() * 100,
      });
    }

    return {
      totalIterations: iterations,
      avgResponseTime: results.reduce((a, b) => a + b.responseTime, 0) / iterations,
      timestamp: new Date(),
    };
  }

  private async simulateSlowResponse() {
    this.logger.info('Simulating slow response');

    const delay = 2000 + Math.random() * 3000;
    await new Promise(resolve => setTimeout(resolve, delay));

    return {
      responseTime: delay,
      status: 'slow',
      timestamp: new Date(),
    };
  }

  private async simulateDataProcessing() {
    this.logger.info('Simulating data processing');

    const recordsProcessed = Math.floor(Math.random() * 10000);
    const errors = Math.floor(Math.random() * 100);

    for (let i = 0; i < errors; i++) {
      this.metrics.incrementError('data_processing', 'low');
    }

    return {
      recordsProcessed,
      errors,
      successRate: ((recordsProcessed - errors) / recordsProcessed) * 100,
      timestamp: new Date(),
    };
  }

  private async simulateApiCall() {
    this.logger.info('Simulating API call');

    const statusCodes = [200, 201, 400, 401, 404, 500, 502, 503];
    const statusCode = statusCodes[Math.floor(Math.random() * statusCodes.length)];

    if (statusCode >= 500) {
      this.metrics.incrementError('api_call', 'critical');
      throw new Error(`API call failed with status ${statusCode}`);
    }

    return {
      statusCode,
      responseTime: Math.random() * 1000,
      timestamp: new Date(),
    };
  }

  private async simulateBasicScenario(name: string) {
    this.logger.info(`Running basic scenario: ${name}`);

    await new Promise(resolve => setTimeout(resolve, Math.random() * 1000));

    return {
      name,
      status: 'completed',
      timestamp: new Date(),
    };
  }

  async getScenarios() {
    return this.prisma.scenario.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  }

  async getScenario(id: string) {
    return this.prisma.scenario.findUnique({
      where: { id },
    });
  }
}