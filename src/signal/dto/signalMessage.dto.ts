export type DeviceDataDTO = {
  data: [time: number, [latitude: number, longitude: number, speed: number]][];
  time: number;
};

export type DevicesModelDTO = {
  [deviceId: string]: DeviceDataDTO;
};
