# Services Architecture & Usage Guide

This document explains how all the services in the Enterprise eCommerce Platform are configured and used.

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    Application Layer                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │   Frontend   │  │   Backend    │  │   Admin UI   │     │
│  │   (React)    │  │  (NestJS)    │  │   (React)    │     │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘     │
└─────────┼──────────────────┼──────────────────┼─────────────┘
          │                  │                  │
┌─────────┼──────────────────┼──────────────────┼─────────────┐
│         │                  │                  │             │
│  ┌──────▼──────┐  ┌────────▼────────┐  ┌─────▼──────┐     │
│  │ PostgreSQL │  │    MongoDB      │  │   Redis    │     │
│  │  (Users,   │  │  (Products)     │  │  (Cache)   │     │
│  │   Orders)  │  │                 │  │            │     │
│  └────────────┘  └─────────────────┘  └────────────┘     │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │         Monitoring & Observability Stack            │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐         │   │
│  │  │Prometheus│  │ Grafana  │  │ ELK Stack│         │   │
│  │  │(Metrics) │  │(Dashboards)│ │ (Logs)  │         │   │
│  │  └──────────┘  └──────────┘  └──────────┘         │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## 📦 Core Services

### 1. Frontend (React SPA)
**Location:** `frontend/`
**Port:** 3000
**Technology:** React 18, TypeScript, Material-UI, Redux Toolkit

**Purpose:**
- Customer-facing eCommerce interface
- Admin dashboard for product/order management
- Responsive design for all devices

**Key Features:**
- Product catalog with search and filters
- Shopping cart and checkout
- User authentication
- Order history
- Admin panel

**Configuration:**
- Environment variables in `frontend/.env`
- API URL: `REACT_APP_API_URL=http://localhost:4000`
- Built with Create React App
- Served via Nginx in production

### 2. Backend API (NestJS)
**Location:** `backend/`
**Port:** 4000
**Technology:** NestJS, TypeScript, Express

**Purpose:**
- RESTful API for all operations
- Business logic and data processing
- Authentication and authorization

**Key Modules:**
- `AuthModule`: User authentication (JWT)
- `UsersModule`: User management
- `ProductsModule`: Product CRUD operations
- `OrdersModule`: Order processing
- `CartModule`: Shopping cart (client-side)
- `AdminModule`: Admin operations

**API Endpoints:**
- `/auth/*` - Authentication
- `/products/*` - Product operations
- `/orders/*` - Order management
- `/admin/*` - Admin operations
- `/docs` - Swagger API documentation

## 🗄️ Database Services

### 3. PostgreSQL
**Port:** 5432
**Image:** `postgres:14-alpine`
**Purpose:** Relational data storage

**Stores:**
- User accounts and authentication data
- Orders and order items
- Transactional data

**Connection:**
```env
DATABASE_URL=postgresql://ecommerce_user:ecommerce_pass@postgres:5432/ecommerce_db
```

**Usage:**
- Managed via TypeORM
- Migrations in `backend/src/migrations/`
- Auto-sync in development mode

### 4. MongoDB
**Port:** 27017
**Image:** `mongo:6.0`
**Purpose:** Document store for product catalog

**Stores:**
- Product catalog (100+ products)
- Product categories
- Product metadata

**Connection:**
```env
MONGODB_URI=mongodb://ecommerce_user:ecommerce_pass@mongodb:27017/ecommerce_catalog?authSource=admin
```

**Usage:**
- Managed via Mongoose
- Flexible schema for product variations
- Optimized for read-heavy operations

**Why MongoDB for Products?**
- Flexible schema for varying product attributes
- Better performance for catalog queries
- Easy to scale horizontally

### 5. Redis
**Port:** 6379
**Image:** `redis:7-alpine`
**Purpose:** Caching and session storage

**Usage:**
- Session storage (future enhancement)
- API response caching
- Rate limiting data
- Real-time data (future: cart sync)

**Connection:**
```env
REDIS_HOST=redis
REDIS_PORT=6379
```

## 📊 Monitoring Services

### 6. Prometheus
**Port:** 9090
**Image:** `prom/prometheus:latest`
**Purpose:** Metrics collection and storage

**What it monitors:**
- Application metrics (request rates, response times)
- Infrastructure metrics (CPU, memory, disk)
- Database metrics (connection pools, query performance)
- Custom business metrics (orders per minute, revenue)

**Configuration:**
- Config file: `monitoring/prometheus/prometheus.yml`
- Scrape interval: 15 seconds
- Alert rules: `monitoring/prometheus/alert_rules.yml`

**Access:**
- Web UI: http://localhost:9090
- Query language: PromQL
- Data retention: 15 days (configurable)

**Key Metrics:**
- `http_requests_total` - Total HTTP requests
- `http_request_duration_seconds` - Request latency
- `node_memory_MemAvailable_bytes` - Available memory
- `node_cpu_seconds_total` - CPU usage

### 7. Grafana
**Port:** 3001
**Image:** `grafana/grafana:latest`
**Purpose:** Visualization and dashboards

**Features:**
- Pre-configured dashboards
- Real-time monitoring
- Alert notifications
- Custom dashboards

**Access:**
- Web UI: http://localhost:3001
- Default credentials: `admin/admin`
- Change password on first login

**Dashboards:**
- Application Performance
- Infrastructure Health
- Database Metrics
- Business Metrics (orders, revenue)

**Configuration:**
- Data source: Prometheus (auto-configured)
- Provisioning: `monitoring/grafana/provisioning/`

## 📝 Logging Services

### 8. ELK Stack (Elasticsearch, Logstash, Kibana)
**Status:** Configured but not running in docker-compose (optional)

**Purpose:** Centralized logging and log analysis

**Components:**

#### Elasticsearch
- Stores and indexes logs
- Full-text search capabilities
- Scalable and distributed

#### Logstash
- Collects logs from various sources
- Parses and transforms log data
- Sends to Elasticsearch

#### Kibana
- Web UI for log visualization
- Search and filter logs
- Create visualizations and dashboards

**Filebeat Configuration:**
- Config: `logging/filebeat.yml`
- Collects container logs
- Ships to Elasticsearch

**Usage:**
```bash
# To enable ELK Stack, add to docker-compose.yml:
elasticsearch:
  image: docker.elastic.co/elasticsearch/elasticsearch:8.0.0
  # ... configuration

logstash:
  image: docker.elastic.co/logstash/logstash:8.0.0
  # ... configuration

kibana:
  image: docker.elastic.co/kibana/kibana:8.0.0
  # ... configuration
```

## 🚀 CI/CD Services

### 9. Jenkins
**Status:** External service (not in docker-compose)
**Purpose:** Continuous Integration and Deployment

**Pipeline:** `jenkins/Jenkinsfile`

**Stages:**
1. **Checkout** - Get code from repository
2. **Security Scan (Gitleaks)** - Detect secrets in code
3. **Build** - Build frontend and backend
4. **Test** - Run unit and integration tests
5. **Code Quality (SonarQube)** - Static code analysis
6. **Build Docker Images** - Create container images
7. **Security Scan (Trivy)** - Scan container images
8. **Deploy** - Deploy to Dev/QA/Prod based on branch

**Branch Strategy:**
- `develop` → Deploys to Dev environment
- `release/*` → Deploys to QA environment
- `main` → Deploys to Production (manual approval)

## ☸️ Kubernetes Services

### 10. Kubernetes (K8s)
**Status:** Configuration ready, deploy to AWS EKS or Azure AKS
**Purpose:** Container orchestration

**Manifests:** `k8s/`

**Components:**

#### Namespaces
- `dev` - Development environment
- `qa` - Quality assurance environment
- `production` - Production environment

#### Deployments
- `deployment-backend.yaml` - Backend API pods
- `deployment-frontend.yaml` - Frontend pods

#### Services
- `service-backend.yaml` - Backend service (LoadBalancer)
- `service-frontend.yaml` - Frontend service (LoadBalancer)

#### Horizontal Pod Autoscaler (HPA)
- `hpa-backend.yaml` - Auto-scales backend based on CPU/memory
- Min replicas: 3
- Max replicas: 10
- Scale when CPU > 70% or Memory > 80%

**Deployment:**
```bash
# Apply to Kubernetes cluster
kubectl apply -f k8s/namespace-dev.yaml
kubectl apply -f k8s/deployment-backend.yaml -n dev
kubectl apply -f k8s/deployment-frontend.yaml -n dev
kubectl apply -f k8s/service-backend.yaml -n dev
kubectl apply -f k8s/service-frontend.yaml -n dev
kubectl apply -f k8s/hpa-backend.yaml -n dev
```

## 🔒 Security Services

### 11. SonarQube
**Status:** External service (CI/CD pipeline)
**Purpose:** Code quality and security analysis

**Checks:**
- Code smells
- Security vulnerabilities
- Code coverage
- Technical debt

### 12. Trivy
**Status:** CI/CD pipeline
**Purpose:** Container image vulnerability scanning

**Scans:**
- Base image vulnerabilities
- Package vulnerabilities
- Configuration issues

### 13. Gitleaks
**Status:** CI/CD pipeline
**Purpose:** Detect secrets in code

**Detects:**
- API keys
- Passwords
- Tokens
- Private keys

### 14. HashiCorp Vault
**Status:** Production deployment (optional)
**Purpose:** Secrets management

**Features:**
- Secure secret storage
- Dynamic secrets
- Kubernetes integration
- Audit logging

## 📈 How Services Work Together

### Request Flow:
```
User Browser
    ↓
Frontend (React) - Port 3000
    ↓ (API calls)
Backend (NestJS) - Port 4000
    ↓
    ├─→ PostgreSQL (Users, Orders)
    ├─→ MongoDB (Products)
    └─→ Redis (Cache)
```

### Monitoring Flow:
```
Application
    ↓ (metrics)
Prometheus - Port 9090
    ↓ (queries)
Grafana - Port 3001
    ↓ (visualization)
Dashboard
```

### Logging Flow:
```
Application Containers
    ↓ (logs)
Filebeat
    ↓ (ship logs)
Elasticsearch
    ↓ (index)
Kibana
    ↓ (visualize)
Log Dashboard
```

## 🛠️ Service Management

### Start All Services:
```bash
docker-compose up -d
```

### Check Service Status:
```bash
docker-compose ps
```

### View Logs:
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
```

### Stop Services:
```bash
docker-compose down
```

### Restart Service:
```bash
docker-compose restart backend
```

## 📍 Service URLs

| Service | URL | Credentials |
|---------|-----|-------------|
| Frontend | http://localhost:3000 | - |
| Backend API | http://localhost:4000 | - |
| API Docs | http://localhost:4000/docs | - |
| Grafana | http://localhost:3001 | admin/admin |
| Prometheus | http://localhost:9090 | - |
| PostgreSQL | localhost:5432 | ecommerce_user/ecommerce_pass |
| MongoDB | localhost:27017 | ecommerce_user/ecommerce_pass |
| Redis | localhost:6379 | - |

## 🔧 Configuration Files

- **Docker Compose:** `docker-compose.yml`
- **Prometheus:** `monitoring/prometheus/prometheus.yml`
- **Grafana:** `monitoring/grafana/provisioning/`
- **Filebeat:** `logging/filebeat.yml`
- **Kubernetes:** `k8s/*.yaml`
- **Jenkins:** `jenkins/Jenkinsfile`

## 📚 Additional Resources

- [Architecture Documentation](./ARCHITECTURE.md)
- [Deployment Guide](./DEPLOYMENT.md)
- [API Documentation](./API.md)
- [Security Guide](./SECURITY.md)

