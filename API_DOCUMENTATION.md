# VinElectric API Documentation

Complete API documentation for the VinElectric backend services.

## API Overview

**Base URL**: `http://localhost:3001/api`

**Authentication**: JWT Token in Authorization header
```
Authorization: Bearer <your_jwt_token>
```

---

## Authentication Endpoints

### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "Nguyễn Văn A",
  "email": "user@example.com",
  "password": "password123",
  "phone": "+84123456789"
}

Response (201):
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "_id": "user_id",
    "name": "Nguyễn Văn A",
    "email": "user@example.com",
    "role": "user",
    "createdAt": "2026-05-15T12:00:00Z"
  },
  "token": "jwt_token_here"
}
```

### Login User
```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response (200):
{
  "success": true,
  "message": "Login successful",
  "data": {
    "_id": "user_id",
    "name": "Nguyễn Văn A",
    "email": "user@example.com",
    "role": "user"
  },
  "token": "jwt_token_here"
}
```

### Get Current User
```http
GET /auth/me
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "data": {
    "_id": "user_id",
    "name": "Nguyễn Văn A",
    "email": "user@example.com",
    "phone": "+84123456789",
    "role": "user",
    "avatar": "/avatars/user.jpg",
    "address": "123 Đường ABC, Hà Nội",
    "createdAt": "2026-05-15T12:00:00Z"
  }
}
```

---

## Product Endpoints

### Get All Products
```http
GET /products?page=1&limit=10&category=suv&sort=price&order=asc

Response (200):
{
  "success": true,
  "data": [
    {
      "_id": "product_id",
      "name": "VF 5",
      "brand": "VinElectric",
      "price": 500000000,
      "originalPrice": 550000000,
      "image": "/car-vf5.jpg",
      "images": ["/car-vf5.jpg", "..."],
      "description": "SUV điện cao cấp...",
      "specifications": {
        "range": "400km",
        "acceleration": "7.2s",
        "topSpeed": "180km/h",
        "battery": "40kWh",
        "seating": 5
      },
      "category": "suv",
      "rating": 4.7,
      "reviews": 256,
      "inStock": true,
      "createdAt": "2026-05-15T12:00:00Z"
    }
  ],
  "pagination": {
    "total": 100,
    "page": 1,
    "pages": 10
  }
}
```

### Get Single Product
```http
GET /products/{product_id}

Response (200):
{
  "success": true,
  "data": {
    // Product object (same as above)
  }
}
```

### Search Products
```http
GET /products/search?q=VF&category=sedan

Response (200):
{
  "success": true,
  "data": [
    // Filtered product array
  ],
  "total": 5
}
```

### Create Product (Admin Only)
```http
POST /products
Authorization: Bearer <admin_token>
Content-Type: multipart/form-data

FormData:
- name: "VF 8"
- brand: "VinElectric"
- price: 1000000000
- originalPrice: 1100000000
- description: "Premium SUV..."
- category: "suv"
- specifications: JSON string
- images: [file1, file2, ...]

Response (201):
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    // Created product object
  }
}
```

### Update Product (Admin Only)
```http
PUT /products/{product_id}
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "name": "VF 5 Updated",
  "price": 510000000,
  // ... other fields to update
}

Response (200):
{
  "success": true,
  "message": "Product updated successfully",
  "data": {
    // Updated product object
  }
}
```

### Delete Product (Admin Only)
```http
DELETE /products/{product_id}
Authorization: Bearer <admin_token>

Response (200):
{
  "success": true,
  "message": "Product deleted successfully"
}
```

---

## Order Endpoints

### Create Order
```http
POST /orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "items": [
    {
      "productId": "product_id",
      "quantity": 1
    }
  ],
  "shippingAddress": {
    "fullName": "Nguyễn Văn A",
    "email": "user@example.com",
    "phone": "+84123456789",
    "address": "123 Đường ABC",
    "city": "Hà Nội",
    "state": "Hà Nội",
    "zipCode": "100000",
    "country": "Việt Nam"
  },
  "paymentMethod": "credit-card"
}

Response (201):
{
  "success": true,
  "message": "Order created successfully",
  "data": {
    "_id": "order_id",
    "userId": "user_id",
    "items": [...],
    "totalPrice": 550000000,
    "status": "pending",
    "shippingAddress": {...},
    "paymentMethod": "credit-card",
    "createdAt": "2026-05-15T12:00:00Z"
  }
}
```

### Get All Orders (Admin Only)
```http
GET /orders?status=confirmed&page=1&limit=20
Authorization: Bearer <admin_token>

Response (200):
{
  "success": true,
  "data": [
    // Array of order objects
  ],
  "pagination": {
    "total": 150,
    "page": 1,
    "pages": 8
  }
}
```

### Get User Orders
```http
GET /orders/user/{user_id}
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "data": [
    // Array of user's orders
  ]
}
```

### Get Order Details
```http
GET /orders/{order_id}
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "data": {
    // Full order object
  }
}
```

### Update Order Status (Admin Only)
```http
PATCH /orders/{order_id}/status
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "status": "shipped"
}

Response (200):
{
  "success": true,
  "message": "Order status updated",
  "data": {
    // Updated order
  }
}
```

---

## Contact Endpoints

### Create Contact Message
```http
POST /contacts
Content-Type: application/json

{
  "name": "Nguyễn Văn A",
  "email": "user@example.com",
  "phone": "+84123456789",
  "subject": "Inquiry about VF 5",
  "message": "I would like to know more about..."
}

Response (201):
{
  "success": true,
  "message": "Message sent successfully",
  "data": {
    "_id": "contact_id",
    "name": "Nguyễn Văn A",
    "email": "user@example.com",
    "phone": "+84123456789",
    "subject": "Inquiry about VF 5",
    "message": "I would like to know more about...",
    "status": "new",
    "createdAt": "2026-05-15T12:00:00Z"
  }
}
```

### Get All Contact Messages (Admin Only)
```http
GET /contacts?status=new&page=1&limit=20
Authorization: Bearer <admin_token>

Response (200):
{
  "success": true,
  "data": [
    // Array of contact messages
  ],
  "pagination": {
    "total": 45,
    "page": 1,
    "pages": 3
  }
}
```

### Update Contact Status (Admin Only)
```http
PATCH /contacts/{contact_id}/status
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "status": "responded"
}

Response (200):
{
  "success": true,
  "message": "Contact status updated",
  "data": {
    // Updated contact
  }
}
```

### Delete Contact Message (Admin Only)
```http
DELETE /contacts/{contact_id}
Authorization: Bearer <admin_token>

Response (200):
{
  "success": true,
  "message": "Contact message deleted"
}
```

---

## User Endpoints

### Get All Users (Admin Only)
```http
GET /users?page=1&limit=20
Authorization: Bearer <admin_token>

Response (200):
{
  "success": true,
  "data": [
    // Array of user objects
  ],
  "pagination": {
    "total": 500,
    "page": 1,
    "pages": 25
  }
}
```

### Update User Profile
```http
PUT /users/{user_id}
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Nguyễn Văn B",
  "phone": "+84987654321",
  "address": "456 Đường XYZ"
}

Response (200):
{
  "success": true,
  "message": "Profile updated successfully",
  "data": {
    // Updated user object
  }
}
```

### Change Password
```http
POST /users/{user_id}/change-password
Authorization: Bearer <token>
Content-Type: application/json

{
  "currentPassword": "oldpassword123",
  "newPassword": "newpassword123",
  "confirmPassword": "newpassword123"
}

Response (200):
{
  "success": true,
  "message": "Password changed successfully"
}
```

### Delete User (Admin Only)
```http
DELETE /users/{user_id}
Authorization: Bearer <admin_token>

Response (200):
{
  "success": true,
  "message": "User deleted successfully"
}
```

---

## Upload Endpoints

### Upload Product Image
```http
POST /upload/product
Authorization: Bearer <admin_token>
Content-Type: multipart/form-data

FormData:
- image: <file>

Response (200):
{
  "success": true,
  "message": "Image uploaded successfully",
  "data": {
    "url": "/uploads/products/image_id.jpg",
    "filename": "image_id.jpg"
  }
}
```

### Upload Avatar
```http
POST /upload/avatar
Authorization: Bearer <token>
Content-Type: multipart/form-data

FormData:
- avatar: <file>

Response (200):
{
  "success": true,
  "message": "Avatar uploaded successfully",
  "data": {
    "url": "/uploads/avatars/avatar_id.jpg",
    "filename": "avatar_id.jpg"
  }
}
```

---

## Error Responses

### Validation Error (400)
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {
    "email": "Invalid email format",
    "password": "Password must be at least 6 characters"
  }
}
```

### Unauthorized (401)
```json
{
  "success": false,
  "message": "Unauthorized - Invalid or missing token"
}
```

### Forbidden (403)
```json
{
  "success": false,
  "message": "Forbidden - Admin access required"
}
```

### Not Found (404)
```json
{
  "success": false,
  "message": "Resource not found"
}
```

### Server Error (500)
```json
{
  "success": false,
  "message": "Internal server error"
}
```

---

## Rate Limiting

- Standard limit: 100 requests per 15 minutes
- Auth endpoints: 5 requests per 15 minutes
- Upload endpoints: 10 requests per hour

---

## Database Collections

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  avatar: String,
  address: String,
  role: String enum ['user', 'admin'],
  createdAt: Date,
  updatedAt: Date
}
```

### Products Collection
```javascript
{
  _id: ObjectId,
  name: String,
  brand: String,
  price: Number,
  originalPrice: Number,
  image: String,
  images: [String],
  description: String,
  specifications: {
    range: String,
    acceleration: String,
    topSpeed: String,
    battery: String,
    seating: Number
  },
  category: String enum ['sedan', 'suv', 'van', 'bus'],
  rating: Number,
  reviews: Number,
  inStock: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Orders Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  items: [{
    productId: ObjectId (ref: Product),
    quantity: Number,
    price: Number
  }],
  totalPrice: Number,
  status: String enum ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'],
  shippingAddress: {
    fullName: String,
    email: String,
    phone: String,
    address: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  paymentMethod: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Contacts Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  phone: String,
  subject: String,
  message: String,
  status: String enum ['new', 'responded', 'closed'],
  createdAt: Date,
  updatedAt: Date
}
```

---

## Testing with cURL

```bash
# Register user
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"User","email":"user@test.com","password":"test123"}'

# Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@test.com","password":"test123"}'

# Get products
curl -X GET http://localhost:3001/api/products

# Create order (with token)
curl -X POST http://localhost:3001/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"items":[...],"shippingAddress":{...}}'
```

---

## Integration with Frontend

The frontend communicates with this API using Axios. Example:

```typescript
// API call from frontend
const response = await axios.post('/api/orders', orderData, {
  headers: { Authorization: `Bearer ${token}` }
});
```

See `types/index.ts` for TypeScript interfaces matching these API responses.

---

**API Version**: 1.0
**Last Updated**: 2026-05-15
