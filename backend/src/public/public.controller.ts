import { Controller, Get, Param, Query } from '@nestjs/common';
import { PublicService } from './public.service';

// These routes are public - no authentication needed
@Controller('public')
export class PublicController {
  constructor(private publicService: PublicService) {}

  // GET /public/feed?page=1&limit=10 - get paginated feed of published blogs
  @Get('feed')
  async getFeed(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    // parse query params with defaults and cap the limit
    const pageNum = Math.max(1, parseInt(page || '1', 10));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit || '10', 10)));
    return this.publicService.getFeed(pageNum, limitNum);
  }

  // GET /public/blogs/:slug - get a single published blog by slug
  @Get('blogs/:slug')
  async getBlogBySlug(@Param('slug') slug: string) {
    return this.publicService.getBlogBySlug(slug);
  }
}
