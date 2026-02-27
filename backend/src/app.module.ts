import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { BlogModule } from './blog/blog.module';
import { PublicModule } from './public/public.module';
import { LikeModule } from './like/like.module';
import { CommentModule } from './comment/comment.module';

@Module({
  imports: [
    // load environment variables
    ConfigModule.forRoot({ isGlobal: true }),

    // rate limiting to prevent spam (found this in the nestjs docs)
    // allows 60 requests per minute per IP
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 60000,
          limit: 60,
        },
      ],
    }),

    // our modules
    PrismaModule,
    AuthModule,
    BlogModule,
    PublicModule,
    LikeModule,
    CommentModule,
  ],
  controllers: [],
  providers: [
    // this makes the rate limiter work on all routes
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
