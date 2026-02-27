import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { BlogService } from './blog.service';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

// All routes here are protected - user must be logged in
@UseGuards(JwtAuthGuard)
@Controller('blogs')
export class BlogController {
  constructor(private blogService: BlogService) {}

  // POST /blogs - create a new blog
  @Post()
  async create(@Request() req: any, @Body() dto: CreateBlogDto) {
    return this.blogService.create(req.user.id, dto);
  }

  // GET /blogs - get all blogs for the logged in user
  @Get()
  async findAll(@Request() req: any) {
    return this.blogService.findAllByUser(req.user.id);
  }

  // GET /blogs/:id - get a single blog by id
  @Get(':id')
  async findOne(@Request() req: any, @Param('id') id: string) {
    return this.blogService.findOneByUser(id, req.user.id);
  }

  // PATCH /blogs/:id - update a blog
  @Patch(':id')
  async update(
    @Request() req: any,
    @Param('id') id: string,
    @Body() dto: UpdateBlogDto,
  ) {
    return this.blogService.update(id, req.user.id, dto);
  }

  // DELETE /blogs/:id - delete a blog
  @Delete(':id')
  async remove(@Request() req: any, @Param('id') id: string) {
    return this.blogService.remove(id, req.user.id);
  }
}
