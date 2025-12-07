# Deployment Guide

## Local Development Setup

### Prerequisites
- Node.js 18+
- Docker & Docker Compose
- PostgreSQL 14+ (or use Docker)
- MongoDB 6+ (or use Docker)

### Steps

1. **Clone the repository**
```bash
git clone <repository-url>
cd ecommerce-platform
```

2. **Install dependencies**
```bash
npm run install:all
```

3. **Set up environment variables**
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Edit the `.env` files with your configuration.

4. **Start databases with Docker**
```bash
docker-compose up -d postgres mongodb redis
```

5. **Run database migrations**
```bash
cd backend
npm run migration:run
```

6. **Start development servers**

Terminal 1 - Backend:
```bash
cd backend
npm run start:dev
```

Terminal 2 - Frontend:
```bash
cd frontend
npm start
```

7. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:4000
- API Docs: http://localhost:4000/api/docs

## Docker Deployment

### Build and run with Docker Compose

```bash
docker-compose up -d
```

This will start all services:
- Frontend (React)
- Backend (NestJS)
- PostgreSQL
- MongoDB
- Redis
- Prometheus
- Grafana

### Access services
- Frontend: http://localhost:3000
- Backend: http://localhost:4000
- Grafana: http://localhost:3001 (admin/admin)

## Kubernetes Deployment (AWS EKS)

### Prerequisites
- AWS CLI configured
- kubectl installed
- Helm 3 installed
- EKS cluster created

### Steps

1. **Configure kubectl**
```bash
aws eks update-kubeconfig --name ecommerce-cluster --region us-east-1
```

2. **Create namespaces**
```bash
kubectl apply -f k8s/namespace-dev.yaml
kubectl apply -f k8s/namespace-qa.yaml
kubectl apply -f k8s/namespace-production.yaml
```

3. **Create secrets**
```bash
kubectl create secret generic ecommerce-secrets \
  --from-literal=database-url=<postgres-url> \
  --from-literal=mongodb-uri=<mongodb-uri> \
  --from-literal=jwt-secret=<jwt-secret> \
  -n <namespace>
```

4. **Deploy applications**
```bash
kubectl apply -f k8s/deployment-backend.yaml -n <namespace>
kubectl apply -f k8s/deployment-frontend.yaml -n <namespace>
kubectl apply -f k8s/service-backend.yaml -n <namespace>
kubectl apply -f k8s/service-frontend.yaml -n <namespace>
kubectl apply -f k8s/hpa-backend.yaml -n <namespace>
```

5. **Verify deployment**
```bash
kubectl get pods -n <namespace>
kubectl get services -n <namespace>
```

## CI/CD Pipeline

The Jenkins pipeline automatically:
1. Checks out code
2. Runs security scans (Gitleaks, Trivy)
3. Runs tests
4. Performs code quality checks (SonarQube)
5. Builds Docker images
6. Deploys to appropriate environment based on branch

### Branch Strategy
- `develop` → Deploys to Dev
- `release/*` → Deploys to QA
- `main` → Deploys to Production (requires manual approval)

## Environment Variables

### Backend
- `NODE_ENV`: Environment (development/production)
- `PORT`: Server port (default: 4000)
- `DATABASE_URL`: PostgreSQL connection string
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: JWT secret key
- `JWT_EXPIRES_IN`: JWT expiration time
- `REDIS_HOST`: Redis host
- `REDIS_PORT`: Redis port
- `CORS_ORIGIN`: CORS allowed origin

### Frontend
- `REACT_APP_API_URL`: Backend API URL
- `REACT_APP_STRIPE_PUBLISHABLE_KEY`: Stripe publishable key

## Monitoring

### Prometheus
- URL: http://localhost:9090
- Scrapes metrics from backend and infrastructure

### Grafana
- URL: http://localhost:3001
- Default credentials: admin/admin
- Pre-configured dashboards for application and infrastructure metrics

## Logging

Logs are collected using Filebeat and sent to Elasticsearch. Access logs via Kibana:
- URL: http://localhost:5601

## Troubleshooting

### Database Connection Issues
- Verify database is running: `docker ps`
- Check connection string in `.env`
- Verify network connectivity

### Port Conflicts
- Change ports in `docker-compose.yml` or `.env` files
- Ensure ports are not in use: `netstat -an | grep <port>`

### Build Failures
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check Node.js version: `node --version` (should be 18+)

