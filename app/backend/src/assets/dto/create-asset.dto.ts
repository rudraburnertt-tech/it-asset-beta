import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsEnum, IsNumber, IsDateString } from 'class-validator';

export enum AssetStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  MAINTENANCE = 'MAINTENANCE',
  RETIRED = 'RETIRED',
}

export enum AssetType {
  LAPTOP = 'LAPTOP',
  DESKTOP = 'DESKTOP',
  MONITOR = 'MONITOR',
  MOBILE = 'MOBILE',
  TABLET = 'TABLET',
  SERVER = 'SERVER',
  NETWORK = 'NETWORK',
  PRINTER = 'PRINTER',
  OTHER = 'OTHER',
}

export class CreateAssetDto {
  @ApiProperty({
    description: 'Asset tag number',
    example: 'IT-2024-001',
  })
  @IsString()
  @IsNotEmpty()
  tagNumber: string;

  @ApiProperty({
    description: 'Asset name',
    example: 'Dell Latitude 7420',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'Asset type',
    example: 'LAPTOP',
    enum: AssetType,
  })
  @IsEnum(AssetType)
  @IsNotEmpty()
  type: AssetType;

  @ApiProperty({
    description: 'Asset brand',
    example: 'Dell',
  })
  @IsString()
  @IsNotEmpty()
  brand: string;

  @ApiProperty({
    description: 'Asset model',
    example: 'Latitude 7420',
  })
  @IsString()
  @IsNotEmpty()
  model: string;

  @ApiProperty({
    description: 'Serial number',
    example: 'ABC123456',
  })
  @IsString()
  @IsOptional()
  serialNumber?: string;

  @ApiProperty({
    description: 'Asset status',
    example: 'ACTIVE',
    enum: AssetStatus,
  })
  @IsEnum(AssetStatus)
  @IsNotEmpty()
  status: AssetStatus;

  @ApiProperty({
    description: 'Purchase date',
    example: '2024-01-15',
  })
  @IsDateString()
  @IsOptional()
  purchaseDate?: string;

  @ApiProperty({
    description: 'Purchase cost',
    example: 1299.99,
  })
  @IsNumber()
  @IsOptional()
  purchaseCost?: number;

  @ApiProperty({
    description: 'Warranty end date',
    example: '2027-01-15',
  })
  @IsDateString()
  @IsOptional()
  warrantyEndDate?: string;

  @ApiProperty({
    description: 'Assigned user ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsOptional()
  assignedUserId?: string;

  @ApiProperty({
    description: 'Asset location',
    example: 'Office Floor 2, Desk 15',
  })
  @IsString()
  @IsOptional()
  location?: string;

  @ApiProperty({
    description: 'Asset notes',
    example: 'High-performance laptop for development work',
  })
  @IsString()
  @IsOptional()
  notes?: string;
}
