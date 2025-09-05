import { Module } from '@nestjs/common';
import { DrawingsService } from './drawings.service';
import { DrawingsController } from './drawings.controller';
import { DrawingLogsModule } from '../drawing-logs/drawing-logs.module';

@Module({
  imports: [DrawingLogsModule],
  controllers: [DrawingsController],
  providers: [DrawingsService],
})
export class DrawingsModule {}
