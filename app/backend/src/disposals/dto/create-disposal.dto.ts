import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsEnum, IsDateString, IsNumber } from 'class-validator';

export enum DisposalMethod {
  RECYCLING = 'RECYCLING',
  DONATION = 'DONATION',
  SALE = 'SALE',
  DESTRUCTION = 'DESTRUCTION',
  RETURN_TO_VENDOR = 'RETURN_TO_VENDOR',
}

export enum DisposalStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export class CreateDisposalDto {
  @ApiProperty({
    description: 'Asset ID to dispose',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsNotEmpty()
  assetId: string;

  @ApiProperty({
    description: 'Disposal method',
    example: 'RECYCLING',
    enum: DisposalMethod,
  })
  @IsEnum(DisposalMethod)
  @IsNotEmpty()
  method: DisposalMethod;

  @ApiProperty({
    description: 'Reason for disposal',
    example: 'Asset is outdated and no longer suitable for business use',
  })
  @IsString()
  @IsNotEmpty()
  reason: string;

  @ApiProperty({
    description: 'Disposal status',
    example: 'PENDING',
    enum: DisposalStatus,
  })
  @IsEnum(DisposalStatus)
  @IsNotEmpty()
  status: DisposalStatus;

  @ApiProperty({
    description: 'Estimated disposal value',
    example: 100.00,
  })
  @IsNumber()
  @IsOptional()
  estimatedValue?: number;

  @ApiProperty({
    description: 'Actual disposal value',
    example: 85.00,
  })
  @IsNumber()
  @IsOptional()
  actualValue?: number;

  @ApiProperty({
    description: 'Disposal company/vendor',
    example: 'GreenTech Recycling Inc.',
  })
  @IsString()
  @IsOptional()
  disposalCompany?: string;

  @ApiProperty({
    description: 'Disposal date',
    example: '2024-02-15',
  })
  @IsDateString()
  @IsOptional()
  disposalDate?: string;

  @ApiProperty({
    description: 'Certificate of disposal reference',
    example: 'CERT-2024-001',
  })
  @IsString()
  @IsOptional()
  certificateReference?: string;

  @ApiProperty({
    description: 'Additional notes',
    example: 'Data wiped and hard drive destroyed before disposal',
  })
  @IsString()
  @IsOptional()
  notes?: string;

  @ApiProperty({
    description: 'Environmental impact notes',
    example: 'Recycled components: 85%, Hazardous waste: 5%',
  })
  @IsString()
  @IsOptional()
  environmentalImpact?: string;
}
