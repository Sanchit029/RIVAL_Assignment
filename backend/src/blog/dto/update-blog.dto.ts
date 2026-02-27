import { IsBoolean, IsOptional, MaxLength } from 'class-validator';

// DTO for updating a blog post - all fields are optional
export class UpdateBlogDto {
  @IsOptional()
  @MaxLength(200, { message: 'Title must be less than 200 characters' })
  title?: string;

  @IsOptional()
  content?: string;

  @IsOptional()
  @IsBoolean()
  isPublished?: boolean;
}
