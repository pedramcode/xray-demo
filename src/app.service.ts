import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  hush(): string {
    return 'silence is golden';
  }
}
