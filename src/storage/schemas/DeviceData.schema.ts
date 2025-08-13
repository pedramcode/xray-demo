import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { Device } from './Device.schema';

export type DeviceDataDocument = HydratedDocument<DeviceData>;

@Schema({
  timestamps: true,
})
export class DeviceData {
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Device' })
  device: Device;

  @Prop()
  time: number;

  @Prop()
  x: number;

  @Prop()
  y: number;

  @Prop()
  speed: number;
}

export const DeviceDataSchema = SchemaFactory.createForClass(DeviceData);
