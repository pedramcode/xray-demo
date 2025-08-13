import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { DeviceData } from './DeviceData.schema';

export type DeviceDocument = HydratedDocument<Device>;

@Schema({
  timestamps: true,
})
export class Device {
  @Prop({ maxLength: 32, required: false })
  name: string;

  @Prop({ required: true, unique: true, maxLength: 32 })
  deviceId: string;

  @Prop({ required: false, maxlength: 128 })
  desc: string;

  @Prop({ type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'DeviceData' }] })
  data: DeviceData[];
}

export const DeviceSchema = SchemaFactory.createForClass(Device);
