import { Injectable } from '@nestjs/common';
import { register, Counter, Histogram, Gauge, collectDefaultMetrics } from 'prom-client';

@Injectable()
export class MetricsService {
  private scenarioCounter: Counter<string>;
  private scenarioDuration: Histogram<string>;
  private errorCounter: Counter<string>;
  private activeScenarios: Gauge<string>;

  constructor() {
    collectDefaultMetrics();

    this.scenarioCounter = new Counter({
      name: 'signal_lab_scenarios_total',
      help: 'Total number of scenarios executed',
      labelNames: ['type', 'status'],
    });

    this.scenarioDuration = new Histogram({
      name: 'signal_lab_scenario_duration_seconds',
      help: 'Duration of scenario execution in seconds',
      labelNames: ['type'],
      buckets: [0.1, 0.5, 1, 2, 5, 10, 30],
    });

    this.errorCounter = new Counter({
      name: 'signal_lab_errors_total',
      help: 'Total number of errors',
      labelNames: ['type', 'severity'],
    });

    this.activeScenarios = new Gauge({
      name: 'signal_lab_active_scenarios',
      help: 'Number of currently active scenarios',
      labelNames: ['type'],
    });
  }

  incrementScenario(type: string, status: string) {
    this.scenarioCounter.inc({ type, status });
  }

  recordDuration(type: string, duration: number) {
    this.scenarioDuration.observe({ type }, duration);
  }

  incrementError(type: string, severity: string) {
    this.errorCounter.inc({ type, severity });
  }

  setActiveScenarios(type: string, count: number) {
    this.activeScenarios.set({ type }, count);
  }

  async getMetrics(): Promise<string> {
    return register.metrics();
  }
}