import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

class SignalDataItem {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsNumber()
  @ApiProperty({ description: 'Timestamp in ms or seconds' })
  time: number;

  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsNumber()
  @ApiProperty({ description: 'Latitude coordinate' })
  x: number;

  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsNumber()
  @ApiProperty({ description: 'Longitude coordinate' })
  y: number;

  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsNumber()
  @ApiProperty({ description: 'Speed in m/s or km/h' })
  speed: number;
}

export default class SignalCreateDTO {
  @ApiProperty()
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsString()
  deviceId: string;

  @ApiProperty()
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsString()
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsOptional()
  deviceName?: string;

  @ApiProperty()
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsString()
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsOptional()
  desc?: string;

  @ApiProperty({
    type: SignalDataItem,
    isArray: true,
    description: 'List of location/speed readings',
  })
  data: SignalDataItem[];
}
