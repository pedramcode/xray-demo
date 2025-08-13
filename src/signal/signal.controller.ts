import { Body, Controller, Get, Post, ValidationPipe } from '@nestjs/common';
import SignalCreateDTO from './dto/signalCreate.dto';
import { SignalService } from './signal.service';

@Controller('signal')
export class SignalController {
  constructor(private readonly signalService: SignalService) {}

  @Post()
  async create(@Body(new ValidationPipe()) data: SignalCreateDTO) {
    const result = await this.signalService.create(data);
    return result;
  }

  @Get()
  async getAll() {
    return await this.signalService.getAll();
  }
}
