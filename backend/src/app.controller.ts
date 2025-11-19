import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): Promise<{
    message: string;
    users: {
      id: string;
      email: string;
      name: string | null;
      createdAt: Date;
      updatedAt: Date;
    }[];
  }> {
    return this.appService.getHello();
  }
}
