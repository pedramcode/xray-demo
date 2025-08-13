import { Module, OnModuleInit } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { RabbitModule } from './rabbit/rabbit.module';
import { RabbitService } from './rabbit/rabbit.service';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), RabbitModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements OnModuleInit {
  constructor(private readonly rabbitmq: RabbitService) {}
  async onModuleInit() {}
}
