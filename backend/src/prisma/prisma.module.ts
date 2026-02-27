import { Module, Global } from '@nestjs/common';
import { PrismaService } from './prisma.service';

// Making this global so we don't have to import PrismaModule in every other module
@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
