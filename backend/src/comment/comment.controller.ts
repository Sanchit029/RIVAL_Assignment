import {
  Controller,
  Post,
  Get,
  Param,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';
import { CommentService } from './comment.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('blogs')
export class CommentController {
  constructor(private commentService: CommentService) {}

  // POST /blogs/:id/comments - create a comment (requires auth)
  @UseGuards(JwtAuthGuard)
  @Post(':id/comments')
  async create(
    @Param('id') blogId: string,
    @Body() dto: CreateCommentDto,
    @Request() req: any,
  ) {
    return this.commentService.create(blogId, req.user.id, dto);
  }

  // GET /blogs/:id/comments - get all comments for a blog (public)
  @Get(':id/comments')
  async findAll(@Param('id') blogId: string) {
    return this.commentService.findAllByBlog(blogId);
  }
}
