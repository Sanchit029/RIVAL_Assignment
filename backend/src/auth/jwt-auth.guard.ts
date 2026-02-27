import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

// Guard that protects routes - only authenticated users can access
// Uses the JWT strategy we defined to validate the token
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
