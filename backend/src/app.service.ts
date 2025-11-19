import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';

@Injectable()
export class AppService {
  constructor(private prisma: PrismaService) {}

  async getHello() {
    // Query the database for all users
    const users = await this.prisma.user.findMany();
    return {
      message: 'Hello from API! Connected to DB.',
      users: users,
    };
  }
}
