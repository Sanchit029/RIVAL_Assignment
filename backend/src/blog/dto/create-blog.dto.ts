import { IsNotEmpty, IsBoolean, IsOptional, MaxLength } from 'class-validator';

// DTO for creating a new blog post
export class CreateBlogDto {
  @IsNotEmpty({ message: 'Title is required' })
  @MaxLength(200, { message: 'Title must be less than 200 characters' })
  title: string;

  @IsNotEmpty({ message: 'Content is required' })
  content: string;

  @IsOptional()
  @IsBoolean()
  isPublished?: boolean;
}
