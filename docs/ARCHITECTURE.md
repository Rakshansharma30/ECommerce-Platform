# Architecture Documentation

## System Architecture

### High-Level Overview

```
┌─────────────┐
│   Client    │
│  (Browser)  │
└──────┬──────┘
       │
       │ HTTPS
       │
┌──────▼─────────────────────────────────────┐
│         Frontend (React SPA)                │
│  - Product Catalog                          │
│  - Shopping Cart                            │
│  - Checkout                                 │
│  - Admin Panel                              │
└──────┬──────────────────────────────────────┘
       │
       │ REST API
       │
┌──────▼─────────────────────────────────────┐
│      Backend (NestJS Microservices)        │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐ │
│  │   Auth   │  │ Products │  │  Orders  │ │
│  │ Service  │  │ Service  │  │ Service  │ │
│  └──────────┘  └──────────┘  └──────────┘ │
│  ┌──────────┐  ┌──────────┐              │
│  │   Cart   │  │  Admin   │              │
│  │ Service  │  │ Service  │              │
│  └──────────┘  └──────────┘              │
└──────┬──────────────────────────────────────┘
       │
       ├──────────────┬──────────────┐
       │              │              │
┌──────▼──────┐ ┌────▼─────┐ ┌─────▼─────┐
│ PostgreSQL  │ │ MongoDB  │ │  Redis    │
│ (Users,     │ │(Products) │ │  (Cache)  │
│  Orders)    │ │          │ │           │
└─────────────┘ └──────────┘ └───────────┘
```

## Technology Stack

### Frontend
- **Framework**: React 18 with TypeScript
- **State Management**: Redux Toolkit
- **UI Library**: Material-UI (MUI)
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Build Tool**: Create React App

### Backend
- **Framework**: NestJS (Node.js)
- **Language**: TypeScript
- **ORM**: TypeORM (PostgreSQL)
- **ODM**: Mongoose (MongoDB)
- **Authentication**: JWT with Passport
- **Validation**: class-validator
- **Documentation**: Swagger/OpenAPI

### Databases
- **PostgreSQL**: Relational data (Users, Orders)
- **MongoDB**: Document store (Product Catalog)
- **Redis**: Caching and session storage

### Infrastructure
- **Containerization**: Docker
- **Orchestration**: Kubernetes
- **CI/CD**: Jenkins
- **Monitoring**: Prometheus + Grafana
- **Logging**: ELK Stack (Elasticsearch, Logstash, Kibana)
- **Cloud**: AWS EKS / Azure AKS

## Microservices Architecture

### Auth Service
- User registration and login
- JWT token generation and validation
- Password hashing and verification
- User profile management

### Products Service
- Product CRUD operations
- Product search and filtering
- Category management
- Inventory tracking

### Orders Service
- Order creation and management
- Order status tracking
- Order history
- Payment processing integration

### Cart Service
- Shopping cart management (client-side with Redux)
- Cart persistence (localStorage)
- Cart synchronization

### Admin Service
- Dashboard statistics
- User management
- Order management
- System administration

## Data Flow

### User Registration Flow
```
User → Frontend → Auth API → Users Service → PostgreSQL
                                    ↓
                            JWT Token → Frontend
```

### Product Browsing Flow
```
User → Frontend → Products API → Products Service → MongoDB
                                              ↓
                                    Product List → Frontend
```

### Order Placement Flow
```
User → Frontend → Orders API → Orders Service → PostgreSQL
                                    ↓
                            Order Items → PostgreSQL
                                    ↓
                            Inventory Update → MongoDB
```

## Security Architecture

### Authentication Flow
1. User submits credentials
2. Backend validates credentials
3. JWT token generated and returned
4. Frontend stores token in localStorage
5. Token included in subsequent API requests
6. Backend validates token on each request

### Authorization
- Role-based access control (RBAC)
- Admin routes protected by AdminGuard
- User routes protected by JwtAuthGuard

## Scalability

### Horizontal Scaling
- Kubernetes HPA (Horizontal Pod Autoscaler)
- Auto-scaling based on CPU/Memory metrics
- Load balancing with Kubernetes Services

### Database Scaling
- PostgreSQL: Read replicas for read-heavy operations
- MongoDB: Sharding for large datasets
- Redis: Cluster mode for high availability

### Caching Strategy
- Redis for session storage
- Redis for frequently accessed data
- CDN for static assets

## Monitoring & Observability

### Metrics
- Application metrics (Prometheus)
- Infrastructure metrics (Node Exporter)
- Custom business metrics

### Logging
- Centralized logging with ELK Stack
- Structured logging (JSON format)
- Log aggregation and analysis

### Alerting
- Prometheus alerting rules
- Grafana alert notifications
- PagerDuty integration (optional)

## Deployment Architecture

### Development
- Local Docker Compose setup
- Hot reload for development
- Local databases

### Staging/QA
- Kubernetes namespace: `qa`
- Automated testing
- Production-like environment

### Production
- Kubernetes namespace: `production`
- High availability setup
- Auto-scaling enabled
- Blue-green deployments
- Canary releases (optional)

## Performance Optimization

### Frontend
- Code splitting
- Lazy loading
- Image optimization
- CDN for static assets

### Backend
- Database query optimization
- Caching strategies
- Connection pooling
- Async processing

### Database
- Indexing on frequently queried fields
- Query optimization
- Connection pooling
- Read replicas

## Disaster Recovery

### Backup Strategy
- Daily database backups
- Automated backup retention
- Point-in-time recovery

### High Availability
- Multi-AZ deployment
- Database replication
- Load balancing
- Health checks and auto-healing

