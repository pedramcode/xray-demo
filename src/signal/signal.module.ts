import { Module } from '@nestjs/common';
import { SignalService } from './signal.service';
import { SignalController } from './signal.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Device, DeviceSchema } from 'src/storage/schemas/Device.schema';
import {
  DeviceData,
  DeviceDataSchema,
} from 'src/storage/schemas/DeviceData.schema';
import { RabbitModule } from 'src/rabbit/rabbit.module';

@Module({
  imports: [
    RabbitModule,
    MongooseModule.forFeature([
      { name: Device.name, schema: DeviceSchema },
      { name: DeviceData.name, schema: DeviceDataSchema },
    ]),
  ],
  providers: [SignalService],
  controllers: [SignalController],
})
export class SignalModule {}
