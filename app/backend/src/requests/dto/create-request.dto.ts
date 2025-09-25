import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsEnum, IsDateString } from 'class-validator';

export enum RequestType {
  NEW_ASSET = 'NEW_ASSET',
  REPLACEMENT = 'REPLACEMENT',
  MAINTENANCE = 'MAINTENANCE',
  RETURN = 'RETURN',
  DISPOSAL = 'DISPOSAL',
}

export enum RequestStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export enum RequestPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  URGENT = 'URGENT',
}

export class CreateRequestDto {
  @ApiProperty({
    description: 'Request type',
    example: 'NEW_ASSET',
    enum: RequestType,
  })
  @IsEnum(RequestType)
  @IsNotEmpty()
  type: RequestType;

  @ApiProperty({
    description: 'Request title',
    example: 'New laptop for development work',
  })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    description: 'Request description',
    example: 'Need a high-performance laptop for software development',
  })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({
    description: 'Request priority',
    example: 'MEDIUM',
    enum: RequestPriority,
  })
  @IsEnum(RequestPriority)
  @IsNotEmpty()
  priority: RequestPriority;

  @ApiProperty({
    description: 'Asset type requested',
    example: 'LAPTOP',
  })
  @IsString()
  @IsOptional()
  assetType?: string;

  @ApiProperty({
    description: 'Asset brand preference',
    example: 'Dell',
  })
  @IsString()
  @IsOptional()
  assetBrand?: string;

  @ApiProperty({
    description: 'Asset model preference',
    example: 'Latitude 7420',
  })
  @IsString()
  @IsOptional()
  assetModel?: string;

  @ApiProperty({
    description: 'Estimated cost',
    example: 1299.99,
  })
  @IsOptional()
  estimatedCost?: number;

  @ApiProperty({
    description: 'Justification for the request',
    example: 'Current laptop is outdated and cannot handle modern development tools',
  })
  @IsString()
  @IsOptional()
  justification?: string;

  @ApiProperty({
    description: 'Requested delivery date',
    example: '2024-02-01',
  })
  @IsDateString()
  @IsOptional()
  requestedDeliveryDate?: string;

  @ApiProperty({
    description: 'Additional notes',
    example: 'Prefer 16GB RAM and SSD storage',
  })
  @IsString()
  @IsOptional()
  notes?: string;

  @ApiProperty({
    description: 'Asset ID (for replacement/return/disposal requests)',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsOptional()
  assetId?: string;
}
