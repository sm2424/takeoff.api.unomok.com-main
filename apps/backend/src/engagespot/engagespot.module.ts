import { Global, Module } from '@nestjs/common';
import { EngagespotService } from './engagespot.service';

@Global()
@Module({
  providers: [EngagespotService],
  exports: [EngagespotService],
})
export class EngagespotModule {}
