import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PublicService {
  constructor(private prisma: PrismaService) {}

  // Get a single published blog by slug (for public view)
  async getBlogBySlug(slug: string) {
    const blog = await this.prisma.blog.findUnique({
      where: { slug },
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
        _count: {
          select: { likes: true, comments: true },
        },
        comments: {
          orderBy: { createdAt: 'desc' },
          include: {
            user: {
              select: { id: true, name: true, email: true },
            },
          },
        },
      },
    });

    // only return published blogs
    if (!blog || !blog.isPublished) {
      throw new NotFoundException('Blog not found');
    }

    return blog;
  }

  // Get paginated feed of published blogs
  async getFeed(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;

    // get published blogs sorted by newest first
    const blogs = await this.prisma.blog.findMany({
      where: { isPublished: true },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
        _count: {
          select: { likes: true, comments: true },
        },
      },
    });

    // get total count for pagination
    const total = await this.prisma.blog.count({
      where: { isPublished: true },
    });

    return {
      data: blogs,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }
}
