import {
  Controller,
  Post,
  Delete,
  Get,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { LikeService } from './like.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

// All like routes require authentication
@UseGuards(JwtAuthGuard)
@Controller('blogs')
export class LikeController {
  constructor(private likeService: LikeService) {}

  // POST /blogs/:id/like - like a blog
  @Post(':id/like')
  async likeBlog(@Param('id') id: string, @Request() req: any) {
    return this.likeService.likeBlog(id, req.user.id);
  }

  // DELETE /blogs/:id/like - unlike a blog
  @Delete(':id/like')
  async unlikeBlog(@Param('id') id: string, @Request() req: any) {
    return this.likeService.unlikeBlog(id, req.user.id);
  }

  // GET /blogs/:id/like/status - check if user has liked a blog
  @Get(':id/like/status')
  async getLikeStatus(@Param('id') id: string, @Request() req: any) {
    return this.likeService.hasUserLiked(id, req.user.id);
  }
}
