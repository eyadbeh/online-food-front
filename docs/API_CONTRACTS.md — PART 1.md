# API_CONTRACTS.md — PART 1

# Authentication APIs

Base URL

/api/auth

---

# Register

POST /api/auth/register

Description:

Create a new customer account.

Authentication:

Not Required

Request Body:

```json
{
  "firstName": "Eyad",
  "lastName": "Osama",
  "email": "eyad@example.com",
  "phone": "01000000000",
  "password": "Password@123",
  "confirmPassword": "Password@123"
}
```

Validation Rules:

- firstName required
- lastName required
- email required
- email unique
- password min 8 chars
- password must contain uppercase, lowercase, number, special character
- confirmPassword must match password

Success Response

201 Created

```json
{
  "success": true,
  "message": "Account created successfully. Please verify your email.",
  "data": {
    "userId": "USER_ID"
  }
}
```

Error Responses

409 Email already exists

422 Validation error

Frontend Usage

Register Page

---

# Login

POST /api/auth/login

Request Body

```json
{
  "email": "eyad@example.com",
  "password": "Password@123"
}
```

Success Response

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "_id": "",
      "firstName": "",
      "lastName": "",
      "email": "",
      "role": "customer"
    },
    "accessToken": ""
  }
}
```

Error Responses

401 Invalid credentials

403 Email not verified

Frontend Usage

Login Page

---

# Refresh Token

POST /api/auth/refresh-token

Authentication:

Refresh Token Required

Success Response

```json
{
  "success": true,
  "data": {
    "accessToken": ""
  }
}
```

---

# Logout

POST /api/auth/logout

Authentication:

Required

Success Response

```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

# Verify Email

POST /api/auth/verify-email

Request Body

```json
{
  "token": "EMAIL_VERIFICATION_TOKEN"
}
```

Success Response

```json
{
  "success": true,
  "message": "Email verified successfully"
}
```

---

# Resend Verification

POST /api/auth/resend-verification

Request Body

```json
{
  "email": "eyad@example.com"
}
```

Success Response

```json
{
  "success": true,
  "message": "Verification email sent"
}
```

---

# Forgot Password

POST /api/auth/forgot-password

Request Body

```json
{
  "email": "eyad@example.com"
}
```

Success Response

```json
{
  "success": true,
  "message": "Password reset email sent"
}
```

---

# Reset Password

POST /api/auth/reset-password

Request Body

```json
{
  "token": "RESET_TOKEN",
  "password": "Password@123",
  "confirmPassword": "Password@123"
}
```

Success Response

```json
{
  "success": true,
  "message": "Password updated successfully"
}
```

---

# Google OAuth

GET /api/auth/google

Redirect user to Google.

---

# Google Callback

GET /api/auth/google/callback

Success Response

Redirect to Frontend.

---

# GitHub OAuth

GET /api/auth/github

---

# GitHub Callback

GET /api/auth/github/callback

Redirect to Frontend.

---

# Current User

GET /api/auth/me

Authentication:

Required

Success Response

```json
{
  "success": true,
  "data": {
    "_id": "",
    "firstName": "",
    "lastName": "",
    "email": "",
    "phone": "",
    "avatar": "",
    "role": "customer"
  }
}
```

Frontend Usage

Navbar
Profile Page
Protected Routes

---

# User APIs

Base URL

/api/users

Authentication:

Required

---

# Get Profile

GET /api/users/me

Success Response

```json
{
  "success": true,
  "data": {}
}
```

---

# Update Profile

PUT /api/users/me

Request Body

```json
{
  "firstName": "Eyad",
  "lastName": "Osama",
  "phone": "01000000000"
}
```

Success Response

```json
{
  "success": true,
  "message": "Profile updated successfully"
}
```

---

# Change Password

PUT /api/users/change-password

Request Body

```json
{
  "currentPassword": "",
  "newPassword": "",
  "confirmPassword": ""
}
```

Success Response

```json
{
  "success": true,
  "message": "Password changed successfully"
}
```

---

# Upload Avatar

POST /api/users/avatar

Content Type

multipart/form-data

Field

avatar

Success Response

```json
{
  "success": true,
  "data": {
    "avatar": "CLOUDINARY_URL"
  }
}
```

---

# Categories APIs

Base URL

/api/categories

---

# Get Categories

GET /api/categories

Success Response

```json
{
  "success": true,
  "data": [
    {
      "_id": "",
      "name": {
        "en": "Pizza",
        "ar": "بيتزا"
      },
      "image": ""
    }
  ]
}
```

Frontend Usage

Homepage
Menu Page
Admin Dashboard

---

# Get Category

GET /api/categories/:id

Success Response

```json
{
  "success": true,
  "data": {}
}
```

---

# Create Category

POST /api/categories

Authentication:

Admin Only

Request Body

```json
{
  "name": {
    "en": "Pizza",
    "ar": "بيتزا"
  },
  "image": ""
}
```

Success Response

```json
{
  "success": true,
  "message": "Category created successfully"
}
```

---

# Update Category

PUT /api/categories/:id

Authentication:

Admin Only

Success Response

```json
{
  "success": true,
  "message": "Category updated successfully"
}
```

---

# Delete Category

DELETE /api/categories/:id

Authentication:

Admin Only

Success Response

```json
{
  "success": true,
  "message": "Category deleted successfully"
}
```

---

# Products APIs

Base URL

/api/products

---

# Get Products

GET /api/products

Query Params

```text
page
limit
search
category
featured
available
sortBy
sortOrder
minPrice
maxPrice
```

Example

/api/products?page=1&limit=12&category=CATEGORY_ID

Success Response

```json
{
  "success": true,
  "data": {
    "products": [],
    "pagination": {
      "page": 1,
      "limit": 12,
      "totalPages": 5,
      "totalItems": 60
    }
  }
}
```

Frontend Usage

Menu Page

---

# Get Product Details

GET /api/products/:id

Success Response

```json
{
  "success": true,
  "data": {
    "_id": "",
    "name": {
      "en": "",
      "ar": ""
    },
    "description": {
      "en": "",
      "ar": ""
    },
    "price": 120,
    "discountedPrice": 100,
    "averageRating": 4.5,
    "reviewCount": 25,
    "image": "",
    "gallery": []
  }
}
```

Frontend Usage

Product Details Page

---

# Create Product

POST /api/products

Authentication:

Admin Only

Request Body

```json
{
  "category": "CATEGORY_ID",
  "name": {
    "en": "Chicken Burger",
    "ar": "برجر فراخ"
  },
  "description": {
    "en": "Delicious burger",
    "ar": "برجر لذيذ"
  },
  "price": 120,
  "discountedPrice": 100,
  "featured": true,
  "available": true,
  "tags": ["burger", "chicken"]
}
```

Success Response

```json
{
  "success": true,
  "message": "Product created successfully"
}
```

---

# Update Product

PUT /api/products/:id

Authentication:

Admin Only

Success Response

```json
{
  "success": true,
  "message": "Product updated successfully"
}
```

---

# Delete Product

DELETE /api/products/:id

Authentication:

Admin Only

Success Response

```json
{
  "success": true,
  "message": "Product deleted successfully"
}
```

---

# Upload Product Images

POST /api/products/upload

Authentication:

Admin Only

Content Type

multipart/form-data

Fields

image

gallery

Success Response

```json
{
  "success": true,
  "data": {
    "image": "",
    "gallery": []
  }
}
```

---

# Toggle Product Availability

PATCH /api/products/:id/availability

Authentication:

Admin Only

Request Body

```json
{
  "available": true
}
```

---

# Toggle Featured Product

PATCH /api/products/:id/featured

Authentication:

Admin Only

Request Body

```json
{
  "featured": true
}
```

---

# Standard Error Response

All APIs must return:

```json
{
  "success": false,
  "message": "Error message",
  "errors": []
}
```

---

# Standard Success Response

All APIs must return:

```json
{
  "success": true,
  "message": "Success message",
  "data": {}
}
```

---

# AI IMPLEMENTATION RULES

Before implementation:

- Create all routes
- Create all controllers
- Create all services
- Create all validations
- Create all middleware

Do not place business logic inside routes.

Do not place business logic inside controllers.

Business logic must exist only inside services.

Verify every endpoint is registered in Express.

Verify frontend pages are connected to the correct endpoint.

Verify request payloads match validation schemas.

Verify response structures match frontend requirements.

```

```
