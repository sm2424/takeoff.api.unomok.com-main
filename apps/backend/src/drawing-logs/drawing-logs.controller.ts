import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { DrawingLogsService } from './drawing-logs.service';
import { DrawingLogQueryDto } from './dto/drawing-log-query.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('drawing-logs')
@UseGuards(JwtAuthGuard)
export class DrawingLogsController {
  constructor(private readonly drawingLogsService: DrawingLogsService) {}

  @Get()
  async listDrawingLogs(@Query() query: DrawingLogQueryDto) {
    return this.drawingLogsService.listDrawingLogs(query);
  }
}
