import { Controller, Post, Get, Param, Body } from '@nestjs/common';
import { ScenariosService } from './scenarios.service';

@Controller('api/scenarios')
export class ScenariosController {
  constructor(private readonly scenariosService: ScenariosService) {}

  @Post('run')
  async runScenario(@Body() body: { name: string; type: string }) {
    return this.scenariosService.runScenario(body.name, body.type);
  }

  @Get()
  async getScenarios() {
    return this.scenariosService.getScenarios();
  }

  @Get(':id')
  async getScenario(@Param('id') id: string) {
    return this.scenariosService.getScenario(id);
  }
}