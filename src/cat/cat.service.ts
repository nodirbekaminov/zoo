import { Injectable } from '@nestjs/common';

@Injectable()
export class CatService {
  public getHello(): string {
    return 'MYEOW';
  }

  public introudce(): string {
    return 'My name is TOM!';
  }
}
