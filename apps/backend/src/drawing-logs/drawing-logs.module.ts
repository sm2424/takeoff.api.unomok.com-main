import { Module } from '@nestjs/common';
import { DrawingLogsController } from './drawing-logs.controller';
import { DrawingLogsService } from './drawing-logs.service';
import { PrismaModule } from '../prisma/prisma.module';
import { PaginationModule } from '../pagination/pagination.module';

@Module({
  imports: [PaginationModule],
  controllers: [DrawingLogsController],
  providers: [DrawingLogsService],
  exports: [DrawingLogsService],
})
export class DrawingLogsModule {}
