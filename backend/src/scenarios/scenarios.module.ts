import { Module } from '@nestjs/common';
import { ScenariosController } from './scenarios.controller';
import { ScenariosService } from './scenarios.service';
import { PrismaModule } from '../prisma/prisma.module';
import { MetricsModule } from '../metrics/metrics.module';
import { LoggerModule } from '../logger/logger.module';

@Module({
  imports: [PrismaModule, MetricsModule, LoggerModule],
  controllers: [ScenariosController],
  providers: [ScenariosService],
})
export class ScenariosModule {}