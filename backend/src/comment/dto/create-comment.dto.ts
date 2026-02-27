import { IsNotEmpty, MaxLength } from 'class-validator';

// DTO for creating a comment
export class CreateCommentDto {
  @IsNotEmpty({ message: 'Comment content is required' })
  @MaxLength(1000, { message: 'Comment must be less than 1000 characters' })
  content: string;
}
