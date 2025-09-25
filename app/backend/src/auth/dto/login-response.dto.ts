import { ApiProperty } from '@nestjs/swagger';

export class UserDto {
  @ApiProperty({
    description: 'User ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  id: string;

  @ApiProperty({
    description: 'User email',
    example: 'user@company.com',
  })
  email: string;

  @ApiProperty({
    description: 'User role',
    example: 'EMPLOYEE',
    enum: ['EMPLOYEE', 'MANAGER', 'IT_MANAGER', 'PROCUREMENT', 'ADMIN'],
  })
  role: string;

  @ApiProperty({
    description: 'User name',
    example: 'John Doe',
  })
  name: string;
}

export class LoginResponseDto {
  @ApiProperty({
    description: 'JWT access token',
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
  })
  access_token: string;

  @ApiProperty({
    description: 'User information',
    type: UserDto,
  })
  user: UserDto;
}
