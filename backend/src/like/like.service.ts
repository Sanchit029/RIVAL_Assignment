import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LikeService {
  constructor(private prisma: PrismaService) {}

  // Like a blog post
  async likeBlog(blogId: string, userId: string) {
    // check if the blog exists first
    const blog = await this.prisma.blog.findUnique({
      where: { id: blogId },
    });

    if (!blog) {
      throw new NotFoundException('Blog not found');
    }

    // check if the user already liked this blog
    const existingLike = await this.prisma.like.findUnique({
      where: {
        userId_blogId: { userId, blogId },
      },
    });

    if (existingLike) {
      throw new ConflictException('You have already liked this blog');
    }

    // create the like
    await this.prisma.like.create({
      data: { userId, blogId },
    });

    // count how many likes this blog has now
    const likeCount = await this.prisma.like.count({
      where: { blogId },
    });

    return { liked: true, likeCount };
  }

  // Unlike a blog post
  async unlikeBlog(blogId: string, userId: string) {
    // check if the user has liked this blog
    const existingLike = await this.prisma.like.findUnique({
      where: {
        userId_blogId: { userId, blogId },
      },
    });

    if (!existingLike) {
      throw new NotFoundException('You have not liked this blog');
    }

    // delete the like
    await this.prisma.like.delete({
      where: {
        userId_blogId: { userId, blogId },
      },
    });

    // count how many likes are left
    const likeCount = await this.prisma.like.count({
      where: { blogId },
    });

    return { liked: false, likeCount };
  }

  // Check if a user has liked a specific blog
  async hasUserLiked(blogId: string, userId: string) {
    const like = await this.prisma.like.findUnique({
      where: {
        userId_blogId: {
          userId,
          blogId,
        },
      },
    });

    return { liked: !!like };
  }
}
