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

export interface Asset {
  id: string;
  tagNumber: string;
  name: string;
  type: AssetType;
  brand: string;
  model: string;
  serialNumber?: string;
  status: AssetStatus;
  purchaseDate?: string;
  purchaseCost?: number;
  warrantyEndDate?: string;
  assignedUserId?: string;
  location?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  assignedUser?: {
    id: string;
    name: string;
    email: string;
  };
}

export interface CreateAssetRequest {
  tagNumber: string;
  name: string;
  type: AssetType;
  brand: string;
  model: string;
  serialNumber?: string;
  status: AssetStatus;
  purchaseDate?: string;
  purchaseCost?: number;
  warrantyEndDate?: string;
  assignedUserId?: string;
  location?: string;
  notes?: string;
}
