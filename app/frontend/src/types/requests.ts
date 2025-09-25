export enum RequestStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export enum RequestType {
  NEW_ASSET = 'NEW_ASSET',
  REPLACEMENT = 'REPLACEMENT',
  MAINTENANCE = 'MAINTENANCE',
  RETURN = 'RETURN',
  DISPOSAL = 'DISPOSAL',
}

export enum RequestPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  URGENT = 'URGENT',
}

export interface Request {
  id: string;
  type: RequestType;
  title: string;
  description: string;
  priority: RequestPriority;
  status: RequestStatus;
  assetType?: string;
  assetBrand?: string;
  assetModel?: string;
  estimatedCost?: number;
  justification?: string;
  requestedDeliveryDate?: string;
  notes?: string;
  rejectionReason?: string;
  assetId?: string;
  requesterId: string;
  createdAt: string;
  updatedAt: string;
  approvedAt?: string;
  requester: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
  asset?: {
    id: string;
    tagNumber: string;
    name: string;
    type: string;
  };
}

export interface CreateRequestRequest {
  type: RequestType;
  title: string;
  description: string;
  priority: RequestPriority;
  assetType?: string;
  assetBrand?: string;
  assetModel?: string;
  estimatedCost?: number;
  justification?: string;
  requestedDeliveryDate?: string;
  notes?: string;
  assetId?: string;
}
