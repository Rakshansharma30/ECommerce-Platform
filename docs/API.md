# API Documentation

## Base URL
```
http://localhost:4000/api
```

## Authentication

Most endpoints require authentication using JWT tokens. Include the token in the Authorization header:

```
Authorization: Bearer <token>
```

## Endpoints

### Authentication

#### Register
```
POST /auth/register
Body: {
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login
```
POST /auth/login
Body: {
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Current User
```
GET /auth/me
Headers: Authorization: Bearer <token>
```

### Products

#### Get All Products
```
GET /products
Query Parameters:
  - category: string (optional)
  - search: string (optional)
  - minPrice: number (optional)
  - maxPrice: number (optional)
```

#### Get Product by ID
```
GET /products/:id
```

#### Get Categories
```
GET /products/categories
```

#### Create Product (Admin Only)
```
POST /products
Headers: Authorization: Bearer <token>
Body: {
  "name": "Product Name",
  "description": "Product Description",
  "price": 99.99,
  "category": "Electronics",
  "stock": 100,
  "image": "https://example.com/image.jpg"
}
```

#### Update Product (Admin Only)
```
PATCH /products/:id
Headers: Authorization: Bearer <token>
Body: { ... }
```

#### Delete Product (Admin Only)
```
DELETE /products/:id
Headers: Authorization: Bearer <token>
```

### Orders

#### Create Order
```
POST /orders
Headers: Authorization: Bearer <token>
Body: {
  "items": [
    {
      "productId": "product_id",
      "quantity": 2,
      "price": 99.99
    }
  ],
  "shippingAddress": {
    "firstName": "John",
    "lastName": "Doe",
    "address": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA"
  },
  "total": 199.98
}
```

#### Get User Orders
```
GET /orders
Headers: Authorization: Bearer <token>
```

#### Get Order by ID
```
GET /orders/:id
Headers: Authorization: Bearer <token>
```

#### Update Order Status (Admin Only)
```
PATCH /orders/:id/status
Headers: Authorization: Bearer <token>
Body: {
  "status": "shipped"
}
```

### Admin

#### Get Dashboard Stats
```
GET /admin/dashboard
Headers: Authorization: Bearer <token>
```

#### Get All Orders
```
GET /admin/orders
Headers: Authorization: Bearer <token>
```

#### Get All Users
```
GET /admin/users
Headers: Authorization: Bearer <token>
```

#### Update User Role
```
PUT /admin/users/:id/role
Headers: Authorization: Bearer <token>
Body: {
  "role": "admin"
}
```

## Swagger Documentation

Interactive API documentation is available at:
```
http://localhost:4000/api/docs
```

