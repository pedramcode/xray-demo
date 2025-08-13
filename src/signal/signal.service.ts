import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Device } from 'src/storage/schemas/Device.schema';
import { DeviceData } from 'src/storage/schemas/DeviceData.schema';
import SignalCreateDTO from './dto/signalCreate.dto';
import { RabbitService } from 'src/rabbit/rabbit.service';
import { DevicesModelDTO } from './dto/signalMessage.dto';

@Injectable()
export class SignalService implements OnModuleInit {
  constructor(
    @InjectModel(Device.name) private deviceModel: Model<Device>,
    @InjectModel(DeviceData.name) private deviceDataModel: Model<DeviceData>,
    private readonly rabbitService: RabbitService,
  ) {}

  async onModuleInit() {
    await this.rabbitService.consume(async (msg) => {
      try {
        const data: DevicesModelDTO = JSON.parse(
          msg.content.toString(),
        ) as DevicesModelDTO;

        for (const [deviceId, devicePayload] of Object.entries(data)) {
          const formattedData = devicePayload.data.map(
            ([time, [latitude, longitude, speed]]) => ({
              time,
              x: latitude,
              y: longitude,
              speed,
            }),
          );

          const signalDTO: SignalCreateDTO = {
            deviceId,
            data: formattedData,
            time: devicePayload.time,
          } as SignalCreateDTO;

          await this.create(signalDTO);
        }

        // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (err) {
        /* empty */
      }
    });
  }

  async getAll() {
    return await this.deviceModel.find().populate('data');
  }

  async create(data: SignalCreateDTO) {
    const device = await this.deviceModel.create({
      deviceId: data.deviceId,
      name: data.deviceName,
      desc: data.desc,
    });
    const devData: DeviceData[] = [];
    for (const record of data.data) {
      const deviceData = await this.deviceDataModel.create({
        device: device._id,
        speed: record.speed,
        time: record.time,
        x: record.x,
        y: record.y,
      });
      devData.push(deviceData);
    }
    await this.deviceModel.updateOne(
      { deviceId: data.deviceId },
      { data: devData },
    );
    return device;
  }
}
