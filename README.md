# Enterprise Secure eCommerce Platform

A comprehensive, production-ready eCommerce platform built with modern technologies and DevSecOps best practices.

## 🚀 Features

### Customer Features
- User authentication and account management
- Product catalog with categories and advanced search
- Shopping cart and secure checkout
- Payment gateway integration
- Order tracking and history
- Responsive, modern UI

### Admin Features
- Product and inventory management
- Order management and fulfillment
- Customer account management
- Analytics dashboard
- Secure admin authentication

### Technical Features
- Microservices architecture
- RESTful API design
- PostgreSQL for transactional data
- MongoDB for product catalog
- Docker containerization
- Kubernetes-ready deployment
- CI/CD pipeline with Jenkins
- DevSecOps integration (SonarQube, Trivy, Gitleaks)
- Monitoring with Prometheus & Grafana
- Centralized logging with ELK Stack

## 📁 Project Structure

```
.
├── frontend/          # React SPA
├── backend/           # NestJS microservices
├── docker/            # Docker configurations
├── k8s/               # Kubernetes manifests
├── jenkins/           # CI/CD pipeline files
├── monitoring/        # Prometheus & Grafana configs
├── logging/           # ELK Stack configurations
└── docs/              # Documentation
```

## 🛠️ Tech Stack

- **Frontend**: React, TypeScript, Material-UI/Tailwind CSS
- **Backend**: NestJS, TypeScript, Node.js
- **Databases**: PostgreSQL, MongoDB
- **Containerization**: Docker, Docker Compose
- **Orchestration**: Kubernetes
- **CI/CD**: Jenkins
- **Security**: SonarQube, Trivy, Gitleaks, HashiCorp Vault
- **Monitoring**: Prometheus, Grafana
- **Logging**: ELK Stack (Elasticsearch, Logstash, Kibana)

## 🚦 Quick Start

### Prerequisites
- Node.js 18+
- Docker & Docker Compose
- PostgreSQL 14+
- MongoDB 6+

### Local Development Setup

1. **Clone and install dependencies:**
```bash
npm run install:all
```

2. **Start databases with Docker:**
```bash
docker-compose up -d postgres mongodb
```

3. **Configure environment variables:**
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

4. **Run database migrations:**
```bash
cd backend
npm run migration:run
```

5. **Start development servers:**
```bash
# Terminal 1 - Backend
npm run dev:backend

# Terminal 2 - Frontend
npm run dev:frontend
```

6. **Access the application:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:4000
- Admin Panel: http://localhost:3000/admin

### Docker Setup (Full Stack)

```bash
docker-compose up -d
```

This will start:
- Frontend (React)
- Backend (NestJS)
- PostgreSQL
- MongoDB
- Redis (for caching)
- Prometheus
- Grafana

## 📚 Documentation

- [API Documentation](./docs/API.md)
- [Architecture](./docs/ARCHITECTURE.md)
- [Deployment Guide](./docs/DEPLOYMENT.md)
- [Security Guide](./docs/SECURITY.md)

## 🔒 Security

- Static code analysis with SonarQube
- Container image scanning with Trivy
- Secrets management with HashiCorp Vault
- Automated vulnerability assessments
- Role-based access control (RBAC)
- Secure payment processing

## 📊 Monitoring & Logging

- **Prometheus**: Metrics collection
- **Grafana**: Visualization dashboards
- **ELK Stack**: Centralized logging
- **Filebeat**: Log shipping

## 🧪 Testing

```bash
# Backend tests
cd backend && npm test

# Frontend tests
cd frontend && npm test
```

## 📝 License

MIT

## 👥 Contributors

Enterprise eCommerce Platform Team

