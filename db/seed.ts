import { PrismaClient, UserRole, AssetStatus, AssetType, RequestStatus, RequestType, RequestPriority, DisposalStatus, DisposalMethod } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Hash passwords
  const hashedPassword = await bcrypt.hash('password123', 12);
  const adminPassword = await bcrypt.hash('admin123', 12);

  // Create users
  const users = await Promise.all([
    prisma.user.upsert({
      where: { email: 'admin@company.com' },
      update: {},
      create: {
        email: 'admin@company.com',
        password: adminPassword,
        name: 'System Administrator',
        role: UserRole.ADMIN,
      },
    }),
    prisma.user.upsert({
      where: { email: 'itmanager@company.com' },
      update: {},
      create: {
        email: 'itmanager@company.com',
        password: hashedPassword,
        name: 'John IT Manager',
        role: UserRole.IT_MANAGER,
      },
    }),
    prisma.user.upsert({
      where: { email: 'manager@company.com' },
      update: {},
      create: {
        email: 'manager@company.com',
        password: hashedPassword,
        name: 'Jane Manager',
        role: UserRole.MANAGER,
      },
    }),
    prisma.user.upsert({
      where: { email: 'procurement@company.com' },
      update: {},
      create: {
        email: 'procurement@company.com',
        password: hashedPassword,
        name: 'Bob Procurement',
        role: UserRole.PROCUREMENT,
      },
    }),
    prisma.user.upsert({
      where: { email: 'employee1@company.com' },
      update: {},
      create: {
        email: 'employee1@company.com',
        password: hashedPassword,
        name: 'Alice Developer',
        role: UserRole.EMPLOYEE,
      },
    }),
    prisma.user.upsert({
      where: { email: 'employee2@company.com' },
      update: {},
      create: {
        email: 'employee2@company.com',
        password: hashedPassword,
        name: 'Charlie Designer',
        role: UserRole.EMPLOYEE,
      },
    }),
  ]);

  console.log(`✅ Created ${users.length} users`);

  // Create assets
  const assets = await Promise.all([
    prisma.asset.upsert({
      where: { tagNumber: 'IT-2024-001' },
      update: {},
      create: {
        tagNumber: 'IT-2024-001',
        name: 'Dell Latitude 7420',
        type: AssetType.LAPTOP,
        brand: 'Dell',
        model: 'Latitude 7420',
        serialNumber: 'DL7420001',
        status: AssetStatus.ACTIVE,
        purchaseDate: new Date('2024-01-15'),
        purchaseCost: 1299.99,
        warrantyEndDate: new Date('2027-01-15'),
        location: 'Office Floor 2, Desk 15',
        notes: 'High-performance laptop for development work',
        assignedUserId: users[4].id, // Alice Developer
      },
    }),
    prisma.asset.upsert({
      where: { tagNumber: 'IT-2024-002' },
      update: {},
      create: {
        tagNumber: 'IT-2024-002',
        name: 'MacBook Pro 14"',
        type: AssetType.LAPTOP,
        brand: 'Apple',
        model: 'MacBook Pro 14"',
        serialNumber: 'MBP14002',
        status: AssetStatus.ACTIVE,
        purchaseDate: new Date('2024-02-01'),
        purchaseCost: 1999.99,
        warrantyEndDate: new Date('2027-02-01'),
        location: 'Office Floor 1, Desk 8',
        notes: 'Design team laptop with M3 chip',
        assignedUserId: users[5].id, // Charlie Designer
      },
    }),
    prisma.asset.upsert({
      where: { tagNumber: 'IT-2024-003' },
      update: {},
      create: {
        tagNumber: 'IT-2024-003',
        name: 'Dell OptiPlex 7090',
        type: AssetType.DESKTOP,
        brand: 'Dell',
        model: 'OptiPlex 7090',
        serialNumber: 'DO7090003',
        status: AssetStatus.ACTIVE,
        purchaseDate: new Date('2023-12-10'),
        purchaseCost: 899.99,
        warrantyEndDate: new Date('2026-12-10'),
        location: 'Office Floor 3, Desk 22',
        notes: 'Office workstation for general use',
      },
    }),
    prisma.asset.upsert({
      where: { tagNumber: 'IT-2023-045' },
      update: {},
      create: {
        tagNumber: 'IT-2023-045',
        name: 'HP EliteBook 840',
        type: AssetType.LAPTOP,
        brand: 'HP',
        model: 'EliteBook 840',
        serialNumber: 'HE840045',
        status: AssetStatus.MAINTENANCE,
        purchaseDate: new Date('2023-06-15'),
        purchaseCost: 1199.99,
        warrantyEndDate: new Date('2026-06-15'),
        location: 'IT Department',
        notes: 'Under maintenance - keyboard replacement',
      },
    }),
    prisma.asset.upsert({
      where: { tagNumber: 'IT-2022-128' },
      update: {},
      create: {
        tagNumber: 'IT-2022-128',
        name: 'Dell Precision 5550',
        type: AssetType.LAPTOP,
        brand: 'Dell',
        model: 'Precision 5550',
        serialNumber: 'DP5550128',
        status: AssetStatus.RETIRED,
        purchaseDate: new Date('2022-03-20'),
        purchaseCost: 2499.99,
        warrantyEndDate: new Date('2025-03-20'),
        location: 'Storage Room',
        notes: 'Retired - ready for disposal',
      },
    }),
  ]);

  console.log(`✅ Created ${assets.length} assets`);

  // Create requests
  const requests = await Promise.all([
    prisma.request.create({
      data: {
        type: RequestType.NEW_ASSET,
        title: 'New Development Laptop Request',
        description: 'Need a high-performance laptop for new development projects',
        priority: RequestPriority.HIGH,
        status: RequestStatus.PENDING,
        assetType: 'LAPTOP',
        assetBrand: 'Dell',
        assetModel: 'Latitude 7430',
        estimatedCost: 1399.99,
        justification: 'Current laptop is 4 years old and cannot handle modern development tools',
        requestedDeliveryDate: new Date('2024-03-01'),
        notes: 'Prefer 32GB RAM and 1TB SSD',
        requesterId: users[4].id, // Alice Developer
      },
    }),
    prisma.request.create({
      data: {
        type: RequestType.REPLACEMENT,
        title: 'Monitor Replacement',
        description: 'Current monitor has dead pixels and needs replacement',
        priority: RequestPriority.MEDIUM,
        status: RequestStatus.APPROVED,
        assetType: 'MONITOR',
        assetBrand: 'Dell',
        assetModel: 'UltraSharp 27" 4K',
        estimatedCost: 399.99,
        justification: 'Current monitor has multiple dead pixels affecting productivity',
        requestedDeliveryDate: new Date('2024-02-15'),
        notes: 'Need 4K resolution for design work',
        requesterId: users[5].id, // Charlie Designer
      },
    }),
    prisma.request.create({
      data: {
        type: RequestType.MAINTENANCE,
        title: 'Laptop Battery Replacement',
        description: 'Laptop battery is not holding charge',
        priority: RequestPriority.LOW,
        status: RequestStatus.COMPLETED,
        assetType: 'LAPTOP',
        justification: 'Battery life has reduced to 2 hours, affecting productivity',
        notes: 'Warranty repair',
        requesterId: users[4].id, // Alice Developer
        assetId: assets[0].id,
      },
    }),
  ]);

  console.log(`✅ Created ${requests.length} requests`);

  // Create disposals
  const disposals = await Promise.all([
    prisma.disposal.create({
      data: {
        method: DisposalMethod.RECYCLING,
        reason: 'Asset is outdated and no longer suitable for business use',
        status: DisposalStatus.PENDING,
        estimatedValue: 50.00,
        disposalCompany: 'GreenTech Recycling Inc.',
        notes: 'Data wiped and hard drive destroyed before disposal',
        environmentalImpact: 'Recycled components: 85%, Hazardous waste: 5%',
        assetId: assets[4].id, // Retired Dell Precision
        requestedById: users[1].id, // IT Manager
      },
    }),
  ]);

  console.log(`✅ Created ${disposals.length} disposals`);

  console.log('🎉 Database seeding completed successfully!');
  console.log('\n📋 Sample Login Credentials:');
  console.log('Admin: admin@company.com / admin123');
  console.log('IT Manager: itmanager@company.com / password123');
  console.log('Manager: manager@company.com / password123');
  console.log('Employee: employee1@company.com / password123');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
