# IT Asset Management System

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.1.3-blue)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-14.0.4-black)](https://nextjs.org/)
[![NestJS](https://img.shields.io/badge/NestJS-10.0.0-red)](https://nestjs.com/)

A modern, enterprise-ready IT Asset Management System built with Next.js, NestJS, and PostgreSQL. This system provides comprehensive lifecycle management for IT assets including tracking, requests, approvals, and disposal management.

## 🚀 Features

### ✅ Core Features
- **Asset Management**: Complete CRUD operations for IT assets with categorization and status tracking
- **Request Management**: Asset request workflow with approval processes and priority levels
- **Disposal Management**: Environmentally responsible asset disposal with tracking and certificates
- **User Management**: Role-based access control with 5 user roles (Employee, Manager, IT Manager, Procurement, Admin)
- **Authentication & Authorization**: JWT-based security with bcrypt password hashing
- **Responsive UI**: Modern, mobile-friendly interface built with Next.js and TailwindCSS
- **API Documentation**: Comprehensive Swagger/OpenAPI documentation
- **Database Management**: Prisma ORM with PostgreSQL support

### 🎯 Key Capabilities
- **Asset Tracking**: Monitor asset lifecycle from procurement to disposal
- **Request Workflow**: Streamlined approval process for asset requests
- **Role-Based Access**: Granular permissions based on user roles
- **Reporting**: Asset statistics and analytics dashboard
- **Search & Filter**: Advanced filtering and search capabilities
- **Audit Trail**: Complete history tracking for all operations

## 🏗️ Architecture

### Technology Stack
- **Frontend**: Next.js 14, React 18, TypeScript, TailwindCSS
- **Backend**: NestJS, TypeScript, JWT Authentication
- **Database**: PostgreSQL with Prisma ORM
- **Infrastructure**: Docker, Docker Compose
- **CI/CD**: GitHub Actions

### System Architecture
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend API   │    │   Database      │
│   (Next.js)     │◄──►│   (NestJS)      │◄──►│   (PostgreSQL)  │
│   Port: 3000    │    │   Port: 3001    │    │   Port: 5432    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (>= 18.0.0)
- **npm** (>= 9.0.0)
- **Docker** and **Docker Compose**
- **Git**

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/rudraburnertt-tech/it-asset-beta.git
cd it-asset-beta
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Setup
Copy the environment example files and configure them:

```bash
# Backend environment
cp app/backend/env.example app/backend/.env

# Frontend environment (if needed)
cp app/frontend/.env.example app/frontend/.env.local
```

### 4. Start with Docker (Recommended)
```bash
# Start all services
npm run docker:up

# Or using Docker Compose directly
docker-compose -f infra/docker-compose.yml up -d
```

### 5. Database Setup
```bash
# Generate Prisma client
npm run db:generate

# Run database migrations
npm run db:migrate

# Seed the database with sample data
npm run db:seed
```

### 6. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **API Documentation**: http://localhost:3001/api

## 🛠️ Development

### Local Development Setup

#### Option 1: Docker Development (Recommended)
```bash
# Start all services in development mode
npm run docker:up

# View logs
docker-compose -f infra/docker-compose.yml logs -f
```

#### Option 2: Local Development
```bash
# Start database
docker-compose -f infra/docker-compose.yml up postgres -d

# Install dependencies
npm install

# Start backend in development mode
npm run dev:backend

# In another terminal, start frontend
npm run dev:frontend
```

### Available Scripts

#### Root Level Scripts
```bash
npm run dev              # Start both frontend and backend
npm run dev:backend      # Start only backend
npm run dev:frontend     # Start only frontend
npm run build            # Build all applications
npm run test             # Run all tests
npm run lint             # Lint all code
npm run docker:up        # Start with Docker
npm run docker:down      # Stop Docker containers
```

#### Database Scripts
```bash
npm run db:generate      # Generate Prisma client
npm run db:migrate       # Run database migrations
npm run db:seed          # Seed database with sample data
```

## 🗄️ Database Schema

### Core Entities
- **Users**: User management with role-based access
- **Assets**: IT asset information and tracking
- **Requests**: Asset request workflow management
- **Disposals**: Asset disposal tracking and management

### User Roles
- **EMPLOYEE**: Basic user, can view assigned assets and create requests
- **MANAGER**: Can approve requests and view team assets
- **IT_MANAGER**: Full asset management capabilities
- **PROCUREMENT**: Can manage procurement and vendor relationships
- **ADMIN**: Full system administration access

## 🔐 Authentication

The system uses JWT-based authentication with the following features:
- Secure password hashing with bcrypt
- Role-based access control (RBAC)
- HTTP-only cookies for token storage
- Configurable token expiration

### Default Admin User
After seeding the database, you can log in with:
- **Email**: admin@company.com
- **Password**: admin123

## 📚 API Documentation

The API is fully documented with Swagger/OpenAPI. Access the interactive documentation at:
- **Development**: http://localhost:3001/api
- **Production**: https://your-domain.com/api

### Key API Endpoints
- `POST /auth/login` - User authentication
- `GET /assets` - List assets with filtering
- `POST /assets` - Create new asset
- `GET /requests` - List requests
- `POST /requests` - Create new request
- `GET /disposals` - List disposals

## 🧪 Testing

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:cov

# Run end-to-end tests
npm run test:e2e
```

## 🚀 Deployment

For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md).

### Quick Deployment Options
1. **Docker Compose** (Recommended for small to medium deployments)
2. **Kubernetes** (For large-scale, production deployments)
3. **Cloud Platforms** (AWS, Azure, GCP with container services)

## 📁 Project Structure

```
it-asset-management/
├── app/
│   ├── frontend/          # Next.js React Application
│   │   ├── src/
│   │   │   ├── app/       # App Router pages
│   │   │   ├── lib/       # Utility functions
│   │   │   └── types/     # TypeScript type definitions
│   │   └── public/        # Static assets
│   └── backend/           # NestJS API Server
│       ├── src/
│       │   ├── assets/    # Asset management module
│       │   ├── auth/      # Authentication module
│       │   ├── users/     # User management module
│       │   ├── requests/  # Request management module
│       │   └── disposals/ # Disposal management module
│       └── test/          # Test files
├── db/                    # Database schema and migrations
│   ├── schema.prisma      # Prisma schema
│   └── seed.ts           # Database seeding script
├── infra/                 # Infrastructure and DevOps
│   ├── docker-compose.yml # Docker Compose configuration
│   ├── ci-cd/            # CI/CD pipeline configurations
│   └── k8s/              # Kubernetes manifests
├── docs/                  # Documentation
│   └── ARCHITECTURE.md   # System architecture documentation
└── package.json          # Root package configuration
```

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

### Development Workflow
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: Check the [docs](./docs/) folder for detailed documentation
- **Issues**: Report bugs and request features via [GitHub Issues](https://github.com/rudraburnertt-tech/it-asset-beta/issues)
- **Discussions**: Join the conversation in [GitHub Discussions](https://github.com/rudraburnertt-tech/it-asset-beta/discussions)

## 🗺️ Roadmap

### Phase 1: Core Enhancements
- [ ] Advanced reporting and analytics
- [ ] Workflow engine with configurable approval processes
- [ ] Barcode/QR code generation and scanning
- [ ] Maintenance scheduling and reminders

### Phase 2: Integration & Automation
- [ ] Third-party integrations (NinjaOne, DocuSign, Power BI)
- [ ] Procurement management system
- [ ] Mobile application (React Native)
- [ ] Active Directory/LDAP integration

### Phase 3: Advanced Features
- [ ] AI-powered asset lifecycle prediction
- [ ] Compliance and audit enhancements
- [ ] Multi-tenant support
- [ ] Advanced analytics and insights

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Backend powered by [NestJS](https://nestjs.com/)
- Database management with [Prisma](https://prisma.io/)
- UI components with [TailwindCSS](https://tailwindcss.com/)
- Icons by [Lucide](https://lucide.dev/)

---

**Made with ❤️ by the IT Asset Management Team**

For more information, visit our [GitHub repository](https://github.com/rudraburnertt-tech/it-asset-beta).