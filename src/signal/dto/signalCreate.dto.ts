import { ApiProperty } from '@nestjs/swagger';

class SignalDataItem {
  @ApiProperty({ description: 'Timestamp in ms or seconds' })
  time: number;

  @ApiProperty({ description: 'Latitude coordinate' })
  x: number;

  @ApiProperty({ description: 'Longitude coordinate' })
  y: number;

  @ApiProperty({ description: 'Speed in m/s or km/h' })
  speed: number;
}

export default class SignalCreateDTO {
  @ApiProperty()
  deviceId: string;

  @ApiProperty()
  deviceName?: string;

  @ApiProperty()
  desc?: string;

  @ApiProperty({
    type: SignalDataItem,
    isArray: true,
    description: 'List of location/speed readings',
  })
  data: SignalDataItem[];
}
