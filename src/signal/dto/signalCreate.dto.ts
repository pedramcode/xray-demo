export default class SignalCreateDTO {
  deviceId: string;
  deviceName?: string;
  desc?: string;
  data: { time: number; x: number; y: number; speed: number }[];
}
