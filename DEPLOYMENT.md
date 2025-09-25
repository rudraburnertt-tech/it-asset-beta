# Deployment Guide

This guide provides comprehensive instructions for deploying the IT Asset Management System across different environments and platforms.

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Environment Configuration](#environment-configuration)
3. [Docker Deployment](#docker-deployment)
4. [Kubernetes Deployment](#kubernetes-deployment)
5. [Cloud Platform Deployment](#cloud-platform-deployment)
6. [Production Considerations](#production-considerations)
7. [Monitoring and Logging](#monitoring-and-logging)
8. [Backup and Recovery](#backup-and-recovery)
9. [Troubleshooting](#troubleshooting)

## 🔧 Prerequisites

### System Requirements
- **CPU**: Minimum 2 cores, Recommended 4+ cores
- **RAM**: Minimum 4GB, Recommended 8GB+
- **Storage**: Minimum 20GB free space
- **Network**: Internet access for package downloads

### Software Requirements
- **Docker**: Version 20.10+
- **Docker Compose**: Version 2.0+
- **Node.js**: Version 18+ (for local development)
- **PostgreSQL**: Version 13+ (for production database)

### Optional Requirements
- **Kubernetes**: Version 1.20+ (for K8s deployment)
- **Helm**: Version 3.0+ (for K8s package management)
- **Nginx**: For reverse proxy and load balancing
- **SSL Certificate**: For HTTPS in production

## ⚙️ Environment Configuration

### Environment Variables

Create environment files for different deployment stages:

#### Backend Environment (.env)
```bash
# Database Configuration
DATABASE_URL="postgresql://username:password@host:5432/database_name?schema=public"

# JWT Configuration
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_EXPIRES_IN="24h"

# Server Configuration
PORT=3001
NODE_ENV="production"
FRONTEND_URL="https://your-domain.com"

# Logging
LOG_LEVEL="info"

# Security
CORS_ORIGIN="https://your-domain.com"
```

#### Frontend Environment (.env.local)
```bash
# API Configuration
NEXT_PUBLIC_API_URL="https://api.your-domain.com"

# Application Configuration
NEXT_PUBLIC_APP_NAME="IT Asset Management"
NEXT_PUBLIC_APP_VERSION="1.0.0"
```

### Production Environment Variables
```bash
# Database (Production)
DATABASE_URL="postgresql://prod_user:secure_password@prod-db-host:5432/it_asset_prod"

# JWT (Production - Use strong, unique secret)
JWT_SECRET="your-production-jwt-secret-minimum-32-characters"
JWT_EXPIRES_IN="8h"

# Server (Production)
PORT=3001
NODE_ENV="production"
FRONTEND_URL="https://your-production-domain.com"

# Security (Production)
CORS_ORIGIN="https://your-production-domain.com"
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Logging (Production)
LOG_LEVEL="warn"
LOG_FILE_PATH="/var/log/it-asset-management"
```

## 🐳 Docker Deployment

### Option 1: Docker Compose (Recommended for Small to Medium Deployments)

#### 1. Production Docker Compose
Create `docker-compose.prod.yml`:

```yaml
version: '3.8'

services:
  # PostgreSQL Database
  postgres:
    image: postgres:15-alpine
    container_name: it-asset-postgres-prod
    environment:
      POSTGRES_DB: it_asset_management
      POSTGRES_USER: ${DB_USER}
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./backups:/backups
    networks:
      - it-asset-network
    restart: unless-stopped
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ${DB_USER}"]
      interval: 30s
      timeout: 10s
      retries: 3

  # Backend API
  backend:
    build:
      context: ./app/backend
      dockerfile: Dockerfile.prod
    container_name: it-asset-backend-prod
    environment:
      DATABASE_URL: "postgresql://${DB_USER}:${DB_PASSWORD}@postgres:5432/it_asset_management?schema=public"
      JWT_SECRET: ${JWT_SECRET}
      JWT_EXPIRES_IN: ${JWT_EXPIRES_IN}
      PORT: 3001
      NODE_ENV: production
      FRONTEND_URL: ${FRONTEND_URL}
      LOG_LEVEL: ${LOG_LEVEL}
    ports:
      - "3001:3001"
    depends_on:
      postgres:
        condition: service_healthy
    networks:
      - it-asset-network
    restart: unless-stopped
    volumes:
      - ./logs:/app/logs

  # Frontend
  frontend:
    build:
      context: ./app/frontend
      dockerfile: Dockerfile.prod
    container_name: it-asset-frontend-prod
    environment:
      NEXT_PUBLIC_API_URL: ${NEXT_PUBLIC_API_URL}
    ports:
      - "3000:3000"
    depends_on:
      - backend
    networks:
      - it-asset-network
    restart: unless-stopped

  # Nginx Reverse Proxy
  nginx:
    image: nginx:alpine
    container_name: it-asset-nginx
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - frontend
      - backend
    networks:
      - it-asset-network
    restart: unless-stopped

volumes:
  postgres_data:

networks:
  it-asset-network:
    driver: bridge
```

#### 2. Deploy with Docker Compose
```bash
# Create environment file
cp .env.example .env.prod

# Edit environment variables
nano .env.prod

# Deploy
docker-compose -f docker-compose.prod.yml up -d

# Check status
docker-compose -f docker-compose.prod.yml ps

# View logs
docker-compose -f docker-compose.prod.yml logs -f
```

### Option 2: Individual Docker Containers

#### 1. Build Images
```bash
# Build backend image
docker build -t it-asset-backend:latest ./app/backend

# Build frontend image
docker build -t it-asset-frontend:latest ./app/frontend
```

#### 2. Run Containers
```bash
# Start database
docker run -d \
  --name it-asset-postgres \
  -e POSTGRES_DB=it_asset_management \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=your_password \
  -p 5432:5432 \
  -v postgres_data:/var/lib/postgresql/data \
  postgres:15-alpine

# Start backend
docker run -d \
  --name it-asset-backend \
  --link it-asset-postgres:postgres \
  -e DATABASE_URL="postgresql://postgres:your_password@postgres:5432/it_asset_management" \
  -e JWT_SECRET="your-jwt-secret" \
  -p 3001:3001 \
  it-asset-backend:latest

# Start frontend
docker run -d \
  --name it-asset-frontend \
  --link it-asset-backend:backend \
  -e NEXT_PUBLIC_API_URL="http://backend:3001" \
  -p 3000:3000 \
  it-asset-frontend:latest
```

## ☸️ Kubernetes Deployment

### Prerequisites
- Kubernetes cluster (1.20+)
- kubectl configured
- Helm 3.0+

### 1. Create Namespace
```bash
kubectl create namespace it-asset-management
```

### 2. Create ConfigMaps and Secrets
```bash
# Create ConfigMap
kubectl create configmap it-asset-config \
  --from-literal=JWT_EXPIRES_IN="24h" \
  --from-literal=PORT="3001" \
  --from-literal=NODE_ENV="production" \
  --namespace=it-asset-management

# Create Secret
kubectl create secret generic it-asset-secrets \
  --from-literal=DATABASE_URL="postgresql://user:pass@postgres:5432/db" \
  --from-literal=JWT_SECRET="your-jwt-secret" \
  --namespace=it-asset-management
```

### 3. Deploy PostgreSQL
```yaml
# postgres-deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: postgres
  namespace: it-asset-management
spec:
  replicas: 1
  selector:
    matchLabels:
      app: postgres
  template:
    metadata:
      labels:
        app: postgres
    spec:
      containers:
      - name: postgres
        image: postgres:15-alpine
        env:
        - name: POSTGRES_DB
          value: "it_asset_management"
        - name: POSTGRES_USER
          value: "postgres"
        - name: POSTGRES_PASSWORD
          value: "your_password"
        ports:
        - containerPort: 5432
        volumeMounts:
        - name: postgres-storage
          mountPath: /var/lib/postgresql/data
      volumes:
      - name: postgres-storage
        persistentVolumeClaim:
          claimName: postgres-pvc
---
apiVersion: v1
kind: Service
metadata:
  name: postgres
  namespace: it-asset-management
spec:
  selector:
    app: postgres
  ports:
  - port: 5432
    targetPort: 5432
---
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: postgres-pvc
  namespace: it-asset-management
spec:
  accessModes:
    - ReadWriteOnce
  resources:
    requests:
      storage: 10Gi
```

### 4. Deploy Backend
```yaml
# backend-deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: backend
  namespace: it-asset-management
spec:
  replicas: 3
  selector:
    matchLabels:
      app: backend
  template:
    metadata:
      labels:
        app: backend
    spec:
      containers:
      - name: backend
        image: your-registry/it-asset-backend:latest
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: it-asset-secrets
              key: DATABASE_URL
        - name: JWT_SECRET
          valueFrom:
            secretKeyRef:
              name: it-asset-secrets
              key: JWT_SECRET
        - name: JWT_EXPIRES_IN
          valueFrom:
            configMapKeyRef:
              name: it-asset-config
              key: JWT_EXPIRES_IN
        ports:
        - containerPort: 3001
        livenessProbe:
          httpGet:
            path: /health
            port: 3001
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /health
            port: 3001
          initialDelaySeconds: 5
          periodSeconds: 5
---
apiVersion: v1
kind: Service
metadata:
  name: backend
  namespace: it-asset-management
spec:
  selector:
    app: backend
  ports:
  - port: 3001
    targetPort: 3001
  type: ClusterIP
```

### 5. Deploy Frontend
```yaml
# frontend-deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: frontend
  namespace: it-asset-management
spec:
  replicas: 2
  selector:
    matchLabels:
      app: frontend
  template:
    metadata:
      labels:
        app: frontend
    spec:
      containers:
      - name: frontend
        image: your-registry/it-asset-frontend:latest
        env:
        - name: NEXT_PUBLIC_API_URL
          value: "http://backend:3001"
        ports:
        - containerPort: 3000
---
apiVersion: v1
kind: Service
metadata:
  name: frontend
  namespace: it-asset-management
spec:
  selector:
    app: frontend
  ports:
  - port: 3000
    targetPort: 3000
  type: ClusterIP
```

### 6. Deploy with Helm
```bash
# Create Helm chart
helm create it-asset-management

# Install with Helm
helm install it-asset-management ./it-asset-management \
  --namespace it-asset-management \
  --set image.repository=your-registry/it-asset-backend \
  --set image.tag=latest
```

## ☁️ Cloud Platform Deployment

### AWS Deployment

#### 1. ECS with Fargate
```bash
# Create ECS cluster
aws ecs create-cluster --cluster-name it-asset-management

# Create task definition
aws ecs register-task-definition --cli-input-json file://task-definition.json

# Create service
aws ecs create-service \
  --cluster it-asset-management \
  --service-name it-asset-backend \
  --task-definition it-asset-backend:1 \
  --desired-count 2 \
  --launch-type FARGATE
```

#### 2. EKS (Elastic Kubernetes Service)
```bash
# Create EKS cluster
eksctl create cluster \
  --name it-asset-management \
  --region us-west-2 \
  --nodegroup-name workers \
  --node-type t3.medium \
  --nodes 3

# Deploy application
kubectl apply -f k8s/
```

### Azure Deployment

#### 1. Azure Container Instances
```bash
# Create resource group
az group create --name it-asset-rg --location eastus

# Deploy container
az container create \
  --resource-group it-asset-rg \
  --name it-asset-backend \
  --image your-registry/it-asset-backend:latest \
  --dns-name-label it-asset-backend \
  --ports 3001
```

#### 2. Azure Kubernetes Service (AKS)
```bash
# Create AKS cluster
az aks create \
  --resource-group it-asset-rg \
  --name it-asset-aks \
  --node-count 3 \
  --enable-addons monitoring

# Get credentials
az aks get-credentials --resource-group it-asset-rg --name it-asset-aks

# Deploy application
kubectl apply -f k8s/
```

### Google Cloud Platform (GCP)

#### 1. Google Kubernetes Engine (GKE)
```bash
# Create GKE cluster
gcloud container clusters create it-asset-cluster \
  --zone us-central1-a \
  --num-nodes 3

# Get credentials
gcloud container clusters get-credentials it-asset-cluster --zone us-central1-a

# Deploy application
kubectl apply -f k8s/
```

## 🔒 Production Considerations

### Security
- **SSL/TLS**: Always use HTTPS in production
- **Environment Variables**: Never commit secrets to version control
- **Database Security**: Use strong passwords and network restrictions
- **JWT Secrets**: Use cryptographically secure random strings
- **Rate Limiting**: Implement rate limiting to prevent abuse
- **CORS**: Configure CORS properly for your domain

### Performance
- **Database Indexing**: Ensure proper database indexes
- **Caching**: Implement Redis for session and data caching
- **CDN**: Use CDN for static assets
- **Load Balancing**: Use load balancers for high availability
- **Monitoring**: Implement application performance monitoring

### Scalability
- **Horizontal Scaling**: Design for horizontal scaling
- **Database Scaling**: Consider read replicas for read-heavy workloads
- **Microservices**: Consider breaking into microservices for large deployments
- **Auto-scaling**: Implement auto-scaling based on metrics

## 📊 Monitoring and Logging

### Application Monitoring
```yaml
# prometheus-config.yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: prometheus-config
data:
  prometheus.yml: |
    global:
      scrape_interval: 15s
    scrape_configs:
    - job_name: 'it-asset-backend'
      static_configs:
      - targets: ['backend:3001']
```

### Logging Configuration
```yaml
# fluentd-config.yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: fluentd-config
data:
  fluent.conf: |
    <source>
      @type tail
      path /var/log/containers/*it-asset*.log
      pos_file /var/log/fluentd-containers.log.pos
      tag kubernetes.*
      format json
    </source>
    <match kubernetes.**>
      @type elasticsearch
      host elasticsearch.logging.svc.cluster.local
      port 9200
      index_name it-asset-logs
    </match>
```

## 💾 Backup and Recovery

### Database Backup
```bash
# Automated backup script
#!/bin/bash
BACKUP_DIR="/backups"
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="it_asset_backup_$DATE.sql"

# Create backup
pg_dump -h $DB_HOST -U $DB_USER -d $DB_NAME > $BACKUP_DIR/$BACKUP_FILE

# Compress backup
gzip $BACKUP_DIR/$BACKUP_FILE

# Upload to S3 (optional)
aws s3 cp $BACKUP_DIR/$BACKUP_FILE.gz s3://your-backup-bucket/

# Cleanup old backups (keep last 30 days)
find $BACKUP_DIR -name "*.gz" -mtime +30 -delete
```

### Application Backup
```bash
# Backup application data
tar -czf it-asset-app-backup-$(date +%Y%m%d).tar.gz \
  /var/lib/docker/volumes/it-asset-* \
  /etc/nginx/sites-available/it-asset \
  /etc/ssl/certs/it-asset*
```

## 🔧 Troubleshooting

### Common Issues

#### 1. Database Connection Issues
```bash
# Check database connectivity
docker exec -it it-asset-postgres psql -U postgres -d it_asset_management -c "\l"

# Check network connectivity
docker network ls
docker network inspect it-asset-network
```

#### 2. Application Startup Issues
```bash
# Check container logs
docker logs it-asset-backend
docker logs it-asset-frontend

# Check container status
docker ps -a
docker inspect it-asset-backend
```

#### 3. Performance Issues
```bash
# Check resource usage
docker stats

# Check database performance
docker exec -it it-asset-postgres psql -U postgres -d it_asset_management -c "SELECT * FROM pg_stat_activity;"
```

### Health Checks
```bash
# Backend health check
curl http://localhost:3001/health

# Frontend health check
curl http://localhost:3000/api/health

# Database health check
docker exec -it it-asset-postgres pg_isready -U postgres
```

### Log Analysis
```bash
# View application logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Search for errors
docker-compose logs backend | grep -i error
docker-compose logs frontend | grep -i error
```

## 📞 Support

For deployment issues:
1. Check the [troubleshooting section](#troubleshooting)
2. Review application logs
3. Check system resources
4. Create an issue in the [GitHub repository](https://github.com/rudraburnertt-tech/it-asset-beta/issues)

---

**Deployment Guide Version**: 1.0.0  
**Last Updated**: January 2025  
**Next Review**: Q2 2025
