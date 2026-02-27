import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';

@Injectable()
export class BlogService {
  constructor(private prisma: PrismaService) {}

  // Create a new blog post
  async create(userId: string, dto: CreateBlogDto) {
    // generate a unique slug from the title
    const slug = await this.generateUniqueSlug(dto.title);

    const blog = await this.prisma.blog.create({
      data: {
        title: dto.title,
        slug,
        content: dto.content,
        isPublished: dto.isPublished ?? false,
        userId,
      },
      include: {
        user: {
          select: { id: true, email: true, name: true },
        },
      },
    });

    return blog;
  }

  // Get all blogs for the authenticated user (for dashboard)
  async findAllByUser(userId: string) {
    const blogs = await this.prisma.blog.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: {
        _count: {
          select: { likes: true, comments: true },
        },
      },
    });

    return blogs;
  }

  // Get a single blog by ID (only if the user owns it)
  async findOneByUser(blogId: string, userId: string) {
    const blog = await this.prisma.blog.findUnique({
      where: { id: blogId },
      include: {
        user: {
          select: { id: true, email: true, name: true },
        },
        _count: {
          select: { likes: true, comments: true },
        },
      },
    });

    if (!blog) {
      throw new NotFoundException('Blog not found');
    }

    if (blog.userId !== userId) {
      throw new ForbiddenException('You are not allowed to access this blog');
    }

    return blog;
  }

  // Update a blog post
  async update(blogId: string, userId: string, dto: UpdateBlogDto) {
    // first check if blog exists and belongs to the user
    const blog = await this.prisma.blog.findUnique({
      where: { id: blogId },
    });

    if (!blog) {
      throw new NotFoundException('Blog not found');
    }

    if (blog.userId !== userId) {
      throw new ForbiddenException('You can only edit your own blogs');
    }

    // if title changed, make a new slug
    const updateData: any = { ...dto };
    if (dto.title) {
      updateData.slug = await this.generateUniqueSlug(dto.title);
    }

    const updatedBlog = await this.prisma.blog.update({
      where: { id: blogId },
      data: updateData,
      include: {
        user: {
          select: { id: true, email: true, name: true },
        },
      },
    });

    return updatedBlog;
  }

  // Delete a blog post
  async remove(blogId: string, userId: string) {
    const blog = await this.prisma.blog.findUnique({
      where: { id: blogId },
    });

    if (!blog) {
      throw new NotFoundException('Blog not found');
    }

    if (blog.userId !== userId) {
      throw new ForbiddenException('You can only delete your own blogs');
    }

    await this.prisma.blog.delete({
      where: { id: blogId },
    });

    return { message: 'Blog deleted successfully' };
  }

  // turn a title into a url-friendly slug
  private generateSlug(title: string): string {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '') // remove special characters
      .replace(/\s+/g, '-') // replace spaces with dashes
      .replace(/-+/g, '-'); // remove consecutive dashes
  }

  // make sure the slug is unique by adding -1, -2 etc if needed
  private async generateUniqueSlug(title: string): Promise<string> {
    const baseSlug = this.generateSlug(title);
    let slug = baseSlug;
    let counter = 1;

    // keep trying until we find an unused slug
    while (true) {
      const existing = await this.prisma.blog.findUnique({ where: { slug } });
      if (!existing) {
        return slug;
      }
      slug = `${baseSlug}-${counter}`;
      counter++;
    }
  }
}
