# IT Asset Management System

A modern, enterprise-ready IT Asset Lifecycle Management System built with Next.js, NestJS, and PostgreSQL.

## 🚀 Features

### Current Implementation
- **Authentication & Authorization**: JWT-based auth with role-based access control
- **Asset Management**: Complete CRUD operations for IT assets
- **Request Management**: Asset request workflow with approvals
- **Disposal Management**: Asset disposal tracking and compliance
- **User Interface**: Responsive web application with role-based UI
- **API Documentation**: Swagger/OpenAPI documentation
- **Database**: PostgreSQL with Prisma ORM
- **Containerization**: Docker support for development and production

### User Roles
- **Employee**: View assigned assets, create requests
- **Manager**: Approve requests, view team assets
- **IT Manager**: Manage assets, approve IT requests
- **Procurement**: Handle purchase orders and vendor management
- **Admin**: Full system access and user management

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend API   │    │   Database      │
│   (Next.js)     │◄──►│   (NestJS)      │◄──►│   (PostgreSQL)  │
│   Port: 3000    │    │   Port: 3001    │    │   Port: 5432    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** with App Router
- **TypeScript** for type safety
- **TailwindCSS** for styling
- **React Hook Form** + **Zod** for forms
- **Axios** for API calls

### Backend
- **NestJS** framework
- **TypeScript** for type safety
- **Prisma** ORM
- **JWT** authentication
- **Swagger** API documentation
- **Winston** logging

### Database
- **PostgreSQL** (production)
- **SQLite** (development)
- **Prisma** for database operations

### Infrastructure
- **Docker** & **Docker Compose**
- **GitHub Actions** CI/CD
- **Environment-based** configuration

## 📁 Project Structure

```
it-asset-management/
├── app/
│   ├── frontend/          # Next.js React Application
│   │   ├── src/
│   │   │   ├── app/       # App Router pages
│   │   │   ├── components/# Reusable components
│   │   │   ├── lib/       # API clients and utilities
│   │   │   └── types/     # TypeScript type definitions
│   │   └── package.json
│   └── backend/           # NestJS API Server
│       ├── src/
│       │   ├── auth/      # Authentication module
│       │   ├── users/     # User management
│       │   ├── assets/    # Asset management
│       │   ├── requests/  # Request management
│       │   ├── disposals/ # Disposal management
│       │   └── common/    # Shared utilities
│       └── package.json
├── db/                    # Database schema and migrations
│   ├── schema.prisma
│   ├── seed.ts
│   └── package.json
├── infra/                 # Infrastructure configuration
│   ├── docker-compose.yml
│   ├── ci-cd/
│   └── Dockerfiles
└── docs/                  # Documentation
    └── ARCHITECTURE.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Docker and Docker Compose
- Git

### 1. Clone the Repository
```bash
git clone <repository-url>
cd it-asset-management
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start with Docker Compose
```bash
# Start all services
docker-compose -f infra/docker-compose.yml up -d

# Or start just the database for local development
docker-compose -f infra/docker-compose.dev.yml up -d
```

### 4. Set Up Database
```bash
# Navigate to database directory
cd db

# Install dependencies
npm install

# Generate Prisma client
npm run db:generate

# Run migrations
npm run db:migrate

# Seed with sample data
npm run db:seed
```

### 5. Start Development Servers
```bash
# From project root
npm run dev
```

This will start:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001
- API Documentation: http://localhost:3001/api/docs

## 🔐 Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@company.com | admin123 |
| IT Manager | itmanager@company.com | password123 |
| Manager | manager@company.com | password123 |
| Employee | employee1@company.com | password123 |

## 📚 API Documentation

Once the backend is running, visit http://localhost:3001/api/docs for interactive API documentation.

### Key Endpoints
- `POST /auth/login` - User authentication
- `GET /assets` - List all assets
- `POST /requests` - Create asset request
- `GET /disposals` - List disposal requests

## 🐳 Docker Commands

```bash
# Build and start all services
docker-compose -f infra/docker-compose.yml up --build

# Start only database
docker-compose -f infra/docker-compose.dev.yml up postgres

# Stop all services
docker-compose -f infra/docker-compose.yml down

# View logs
docker-compose -f infra/docker-compose.yml logs -f
```

## 🧪 Testing

```bash
# Backend tests
cd app/backend
npm test

# Frontend linting
cd app/frontend
npm run lint

# Database operations
cd db
npm run db:generate
npm run db:migrate
npm run db:seed
```

## 📊 Development Scripts

```bash
# Install all dependencies
npm install

# Start all services in development
npm run dev

# Build all services
npm run build

# Run linting for all services
npm run lint

# Database operations
npm run db:generate
npm run db:migrate
npm run db:seed
```

## 🔧 Environment Configuration

### Backend Environment Variables
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/it_asset_management"
JWT_SECRET="your-super-secret-jwt-key"
JWT_EXPIRES_IN="24h"
PORT=3001
NODE_ENV="development"
FRONTEND_URL="http://localhost:3000"
LOG_LEVEL="info"
```

### Frontend Environment Variables
```env
NEXT_PUBLIC_API_URL="http://localhost:3001"
```

## 🚀 Deployment

### Production Deployment
1. Configure environment variables
2. Build Docker images
3. Run database migrations
4. Deploy with Docker Compose or Kubernetes

### CI/CD Pipeline
The project includes GitHub Actions workflow for:
- Automated testing
- Docker image building
- Deployment automation

## 🛣️ Roadmap

### Phase 1: Core Enhancements
- [ ] Advanced reporting and analytics
- [ ] Workflow engine for approvals
- [ ] Barcode/QR code support
- [ ] Email notifications

### Phase 2: Integrations
- [ ] NinjaOne API integration
- [ ] DocuSign integration
- [ ] Power BI integration
- [ ] Active Directory integration

### Phase 3: Advanced Features
- [ ] AI-powered asset recommendations
- [ ] Mobile application
- [ ] Multi-tenant support
- [ ] Advanced compliance features

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support and questions:
- Create an issue in the repository
- Check the documentation in `/docs`
- Review the API documentation at `/api/docs`

## 🙏 Acknowledgments

- Built with modern web technologies
- Designed for enterprise scalability
- Following industry best practices
- Comprehensive documentation and testing

---

**Version**: 1.0.0  
**Last Updated**: September 2024  
**Next Review**: Q4 2024
