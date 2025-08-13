import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Device } from 'src/storage/schemas/Device.schema';
import { DeviceData } from 'src/storage/schemas/DeviceData.schema';
import SignalCreateDTO from './dto/signalCreate.dto';

@Injectable()
export class SignalService {
  constructor(
    @InjectModel(Device.name) private deviceModel: Model<Device>,
    @InjectModel(DeviceData.name) private deviceDataModel: Model<DeviceData>,
  ) {}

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
