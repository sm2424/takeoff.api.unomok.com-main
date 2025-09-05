import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { BullModule } from '@nestjs/bull';
import configuration from './configuration/configuration';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';
import { RolesModule } from './roles/roles.module';
import { FileUploadModule } from './file-upload/file-upload.module';
import { TakeoffModule } from './takeoff/takeoff.module';
import { BlueprintFilesModule } from './blueprint-files/blueprint-files.module';
import { ComponentsModule } from './components/components.module';
import { DrawingsModule } from './drawings/drawings.module';
import { DrawingLogsModule } from './drawing-logs/drawing-logs.module';
import { ExportModule } from './export/export.module';
import { PaginationModule } from './pagination/pagination.module';
import { NotificationsModule } from './notifications/notifications.module';
import { UserVerificationModule } from './user-verification/user-verification.module';
import { EngagespotModule } from './engagespot/engagespot.module';
import { ChatbotModule } from './chatbot/chatbot.module';
import { APP_GUARD } from '@nestjs/core';
import { JwtAuthGuard } from './auth/guards/jwt-auth.guard';
import { RolesGuard } from './roles/guards/roles.guard';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
    }),
    BullModule.forRoot({
      redis: {
        host: process.env.REDIS_HOST || 'localhost',
        port: parseInt(process.env.REDIS_PORT || '6379'),
      },
    }),
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '1d' },
    }),
    PrismaModule,
    UsersModule,
    AuthModule,
    RolesModule,
    FileUploadModule,
    TakeoffModule,
    BlueprintFilesModule,
    ComponentsModule,
    DrawingsModule,
    DrawingLogsModule,
    ExportModule,
    PaginationModule,
    NotificationsModule,
    UserVerificationModule,
    EngagespotModule,
    ChatbotModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
  ],
})
export class AppModule {}
