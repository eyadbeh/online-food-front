# API_CONTRACTS.md — PART 5

# Admin Dashboard APIs

## Base URL

```http
/api/admin/dashboard
```

---

## Dashboard Statistics

```http
GET /api/admin/dashboard/stats
```

### Authentication

Admin Required

### Success Response

```json
{
  "success": true,
  "data": {
    "totalUsers": 120,
    "totalOrders": 540,
    "totalProducts": 48,
    "totalCategories": 8,
    "totalRevenue": 125000,
    "pendingOrders": 15,
    "confirmedOrders": 12,
    "deliveredOrders": 490,
    "cancelledOrders": 23
  }
}
```

---

## Revenue Analytics

```http
GET /api/admin/dashboard/revenue
```

### Query Params

```text
period=daily
period=weekly
period=monthly
period=yearly
```

### Success Response

```json
{
  "success": true,
  "data": [
    {
      "label": "Jan",
      "revenue": 5000
    }
  ]
}
```

---

## Orders Analytics

```http
GET /api/admin/dashboard/orders
```

### Success Response

```json
{
  "success": true,
  "data": {
    "pending": 12,
    "confirmed": 8,
    "preparing": 5,
    "outForDelivery": 6,
    "delivered": 420,
    "cancelled": 17
  }
}
```

---

## Top Selling Products

```http
GET /api/admin/dashboard/top-products
```

### Success Response

```json
{
  "success": true,
  "data": [
    {
      "productId": "",
      "productName": "Chicken Burger",
      "totalSold": 520
    }
  ]
}
```

---

## Top Customers

```http
GET /api/admin/dashboard/top-customers
```

### Success Response

```json
{
  "success": true,
  "data": [
    {
      "userId": "",
      "name": "Eyad",
      "totalOrders": 40,
      "totalSpent": 8000
    }
  ]
}
```

---

# User Management APIs

## Base URL

```http
/api/admin/users
```

---

## Get Users

```http
GET /api/admin/users
```

### Query Params

```text
page
limit
search
role
status
```

---

## Get User Details

```http
GET /api/admin/users/:userId
```

---

## Update User Status

```http
PATCH /api/admin/users/:userId/status
```

### Request Body

```json
{
  "isActive": false
}
```

### Business Logic

```text
Disable user login if account inactive
```

---

## Delete User

```http
DELETE /api/admin/users/:userId
```

### Rules

```text
Soft Delete Only
```

---

# Admin Management APIs

## Base URL

```http
/api/admin/admins
```

---

## Get Admins

```http
GET /api/admin/admins
```

---

## Create Admin

```http
POST /api/admin/admins
```

### Request Body

```json
{
  "firstName": "Admin",
  "lastName": "User",
  "email": "admin@example.com",
  "role": "admin"
}
```

---

## Update Admin

```http
PUT /api/admin/admins/:adminId
```

---

## Remove Admin

```http
DELETE /api/admin/admins/:adminId
```

### Rules

```text
Cannot delete last active admin
```

---

# Settings APIs

## Base URL

```http
/api/admin/settings
```

---

## Get Settings

```http
GET /api/admin/settings
```

### Success Response

```json
{
  "success": true,
  "data": {
    "restaurantName": {
      "en": "",
      "ar": ""
    },
    "restaurantDescription": {
      "en": "",
      "ar": ""
    },
    "phone": "",
    "email": "",
    "address": "",
    "facebook": "",
    "instagram": "",
    "twitter": "",
    "linkedin": "",
    "defaultDeliveryFee": 50,
    "currency": "EGP"
  }
}
```

---

## Update Settings

```http
PUT /api/admin/settings
```

### Authentication

Admin Required

---

# Audit Logs APIs

## Base URL

```http
/api/admin/audit-logs
```

---

## Get Audit Logs

```http
GET /api/admin/audit-logs
```

### Query Params

```text
page
limit
entityType
action
userId
dateFrom
dateTo
```

### Success Response

```json
{
  "success": true,
  "data": {
    "logs": [
      {
        "_id": "",
        "entityType": "order",
        "entityId": "",
        "action": "status_updated",
        "performedBy": "",
        "createdAt": ""
      }
    ]
  }
}
```

---

# Seeder APIs (Development Only)

## Base URL

```http
/api/dev
```

---

## Seed Database

```http
POST /api/dev/seed
```

### Environment

```text
Development Only
```

---

## Reset Database

```http
DELETE /api/dev/reset
```

### Environment

```text
Development Only
```

---

# System Health APIs

## Base URL

```http
/api/system
```

---

## Health Check

```http
GET /api/system/health
```

### Success Response

```json
{
  "success": true,
  "data": {
    "server": "healthy",
    "database": "healthy",
    "socket": "healthy",
    "uptime": 123456
  }
}
```

---

# Global Response Contract

## Success Response

```json
{
  "success": true,
  "message": "Success message",
  "data": {}
}
```

---

## Error Response

```json
{
  "success": false,
  "message": "Error message",
  "errors": []
}
```

---

# Role Matrix

| Endpoint            | Customer | Admin |
| ------------------- | -------- | ----- |
| Auth APIs           | ✅       | ✅    |
| Products View       | ✅       | ✅    |
| Categories View     | ✅       | ✅    |
| Cart                | ✅       | ❌    |
| Orders              | ✅       | ❌    |
| Reviews             | ✅       | ❌    |
| Wishlist            | ✅       | ❌    |
| Notifications       | ✅       | ✅    |
| Dashboard Analytics | ❌       | ✅    |
| User Management     | ❌       | ✅    |
| Admin Management    | ❌       | ✅    |
| Audit Logs          | ❌       | ✅    |
| Settings            | ❌       | ✅    |

---

# Critical Business Rules

## Order Creation

```text
Order must have:
- User
- Address
- Items
- Payment Record
- Delivery Fee
- Final Total
```

---

## Coupon Rules

```text
Coupon can expire

Coupon can have usage limit

Coupon can have minimum order amount

Coupon usage tracked per user
```

---

## Delivery Fee Rules

```text
Use Delivery Zone Fee

If zone not found:
Use Default Zone Fee

If default zone missing:
Use Settings.defaultDeliveryFee
```

---

## Audit Log Rules

Every action below MUST create Audit Log:

```text
Create Product
Update Product
Delete Product

Create Category
Update Category
Delete Category

Create Coupon
Update Coupon
Delete Coupon

Order Status Change

User Status Change

Admin Creation

Admin Deletion

Settings Update
```

---

## Notification Rules

Notifications created automatically for:

```text
New Order

Order Confirmed

Order Preparing

Out For Delivery

Delivered

Cancelled

Payment Completed

Payment Failed
```

---

## Socket.IO Rules

Emit realtime events for:

```text
New Order

Order Status Changed

Payment Completed

Payment Failed

Notification Created
```

---

# Production Readiness Checklist

Before project completion verify:

```text
Authentication fully working

Google OAuth working

GitHub OAuth working

JWT working

Refresh Token working

Email Verification working

Forgot Password working

Cloudinary Upload working

Cart working

Checkout working

Coupons working

PayPal working

Cash On Delivery working

Order Tracking working

Notifications working

Socket.IO working

AI Assistant working

FAQ System working

Knowledge Base working

Admin Dashboard working

Analytics working

Audit Logs working

Arabic Language working

English Language working

Responsive Design working
```

---

# Final AI Agent Instructions

The AI Agent MUST perform the following verification before marking the project complete:

```text
1. Verify every model has corresponding:
   - Controller
   - Service
   - Validation
   - Routes

2. Verify every route is registered.

3. Verify every frontend page consumes real backend APIs.

4. Verify no mocked data remains.

5. Verify all environment variables are documented.

6. Verify Postman collection exists.

7. Verify seeders work correctly.

8. Verify MongoDB indexes are created.

9. Verify error handling is implemented globally.

10. Verify project builds successfully.

11. Verify frontend and backend run without warnings.

12. Verify all modules are connected correctly.

13. Verify no orphaned routes, services, models, or components exist.

14. Verify all relations between collections are valid.

15. Generate final implementation report before completion.
```

# END OF API CONTRACTS

```

```
