# README_MASTER.md

# 🍔 Food Ordering System MVP

### Full Stack Food Ordering Platform

A production-ready MVP Food Ordering System built as a technical assessment project.

This project demonstrates:

- Full Stack Development
- Authentication & Authorization
- Real-time Communication
- Payment Integration
- AI Integration
- Admin Dashboard
- Analytics
- Multi-language Support
- Scalable Architecture
- Clean Code Practices

---

# Project Overview

This platform allows customers to:

- Browse food menu
- Search products
- Filter products
- Add products to cart
- Manage wishlist
- Manage addresses
- Apply coupons
- Place orders
- Pay online or cash on delivery
- Track orders in realtime
- Receive notifications
- Chat with AI Assistant
- Switch between Arabic and English

Administrators can:

- Manage products
- Manage categories
- Manage users
- Manage admins
- Manage coupons
- Manage delivery zones
- Manage FAQs
- Manage AI Knowledge Base
- Manage restaurant settings
- Monitor orders
- View analytics
- View audit logs

---

# Key Features

## Authentication System

Implemented Features:

- Register
- Login
- Logout
- JWT Authentication
- Refresh Tokens
- Google OAuth
- GitHub OAuth
- Email Verification
- Forgot Password
- Reset Password
- Role Based Access Control

Roles:

```text
Customer
Admin
```

---

# Customer Features

## Menu

Features:

```text
Browse Products
Search Products
Filter Products
Sort Products
Pagination
Featured Products
Product Details
```

---

## Shopping Cart

Features:

```text
Add To Cart
Update Quantity
Remove Item
Clear Cart
Auto Total Calculation
```

---

## Wishlist

Features:

```text
Add To Wishlist
Remove From Wishlist
View Wishlist
```

---

## Reviews & Ratings

Features:

```text
Rate Products
Write Reviews
Edit Reviews
Delete Reviews
Average Rating Calculation
```

Rules:

```text
Only customers with delivered orders can review products
One review per user per product
```

---

## Address Management

Features:

```text
Create Address
Update Address
Delete Address
Set Default Address
```

---

## Checkout

Features:

```text
Validate Cart
Apply Coupons
Calculate Delivery Fees
Generate Order Summary
```

---

## Payments

Supported:

```text
Cash On Delivery

PayPal
```

---

## Orders

Features:

```text
Create Order
Cancel Order
Track Order
Order History
Realtime Status Updates
```

Order Status Flow:

```text
pending

confirmed

preparing

out_for_delivery

delivered

cancelled
```

---

## Notifications

Features:

```text
Realtime Notifications

Unread Counter

Mark Read

Mark All Read
```

---

## AI Assistant

Powered By:

```text
Google Gemini
```

Capabilities:

```text
Food Recommendations

Menu Questions

Delivery Questions

Order Assistance

FAQ Answers

Knowledge Base Responses
```

AI Response Priority:

```text
1. FAQs

2. Knowledge Base

3. Products

4. Categories

5. Gemini
```

---

# Admin Dashboard

---

## Dashboard Overview

Displays:

```text
Total Revenue

Total Orders

Total Users

Total Products

Order Statistics

Recent Orders
```

---

## Products Management

Features:

```text
Create Product

Update Product

Delete Product

Upload Images

Manage Availability

Featured Products
```

---

## Categories Management

Features:

```text
Create Category

Update Category

Delete Category
```

---

## Orders Management

Features:

```text
View Orders

Filter Orders

Search Orders

Update Order Status

Track Order Progress
```

---

## Users Management

Features:

```text
View Users

Disable Users

Enable Users

Soft Delete Users
```

---

## Admin Management

Features:

```text
Create Admin

Update Admin

Delete Admin

Manage Roles
```

---

## Coupons Management

Features:

```text
Create Coupon

Update Coupon

Delete Coupon

Usage Tracking
```

Coupon Types:

```text
Percentage

Fixed Amount
```

---

## Delivery Zones Management

Features:

```text
Create Zone

Update Zone

Delete Zone

Default Zone

Dynamic Delivery Fees
```

Delivery Fee Logic:

```text
Customer Area Found
→ Use Area Fee

Area Not Found
→ Use Default Zone Fee

Default Zone Missing
→ Use Global Settings Fee
```

---

## FAQ Management

Features:

```text
Create FAQ

Update FAQ

Delete FAQ
```

---

## AI Knowledge Base Management

Features:

```text
Create Knowledge Entry

Update Knowledge Entry

Delete Knowledge Entry
```

---

## Settings Management

Features:

```text
Restaurant Information

Phone

Email

Address

Social Links

Currency

Default Delivery Fee
```

---

## Audit Logs

Tracks:

```text
Products Changes

Categories Changes

Orders Changes

Coupon Changes

Settings Changes

Admin Actions
```

---

# Realtime Features

Implemented Using:

```text
Socket.IO
```

Events:

```text
New Order

Order Status Updated

Payment Completed

Payment Failed

Notification Created
```

---

# Multi-Language Support

Supported Languages:

```text
English

Arabic
```

Features:

```text
RTL Support

Language Switcher

Translation Files

Persistent Language Selection
```

---

# Technology Stack

## Backend

```text
Node.js

Express.js

MongoDB

Mongoose

JWT

Passport.js

Joi

Socket.IO

Cloudinary

Google Gemini API
```

---

## Frontend

```text
React

Vite

Redux Toolkit

React Router

Material UI

Axios

i18next

Socket.IO Client
```

---

# Database Collections

```text
users

admins

categories

products

reviews

favorites

carts

addresses

orders

payments

coupons

deliveryZones

notifications

conversations

messages

faqs

knowledgeBase

settings

auditLogs
```

---

# Project Structure

## Backend

```text
backend/

src/

config/
controllers/
services/
models/
routes/
middlewares/
validators/
utils/
sockets/
seeders/
jobs/
locales/

app.js
server.js
```

---

## Frontend

```text
frontend/

src/

app/
components/
features/
layouts/
pages/
routes/
services/
hooks/
contexts/
store/
i18n/
utils/

App.jsx
main.jsx
```

---

# Environment Variables

## Backend

```env
NODE_ENV=

PORT=

CLIENT_URL=

MONGODB_URI=

JWT_SECRET=
JWT_EXPIRES_IN=

REFRESH_TOKEN_SECRET=
REFRESH_TOKEN_EXPIRES_IN=

SESSION_SECRET=

GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=

EMAIL_HOST=
EMAIL_PORT=
EMAIL_USER=
EMAIL_PASS=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

PAYPAL_CLIENT_ID=
PAYPAL_CLIENT_SECRET=

GEMINI_API_KEY=
```

---

## Frontend

```env
VITE_API_BASE_URL=
VITE_SOCKET_URL=
VITE_GOOGLE_CLIENT_ID=
```

---

# Installation

## Backend

```bash
cd backend

npm install

npm run dev
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

---

# Database Setup

Create MongoDB Database:

```text
food_ordering_system
```

Update:

```env
MONGODB_URI=
```

Run:

```bash
npm run seed
```

---

# Postman

Included:

```text
Postman Collection

Postman Environment
```

Purpose:

```text
API Testing

Authentication Testing

Order Flow Testing

Payment Testing
```

---

# Sample Test Accounts

## Admin

```text
Email:
admin@foodapp.com

Password:
Admin@123
```

---

## Customer

```text
Email:
customer@foodapp.com

Password:
Customer@123
```

---

# Business Logic Highlights

## Dynamic Delivery Fees

Automatically calculated based on customer area.

---

## Coupon Engine

Supports:

```text
Expiration Date

Usage Limits

Minimum Order Amount

Percentage Discounts

Fixed Discounts
```

---

## AI Knowledge Layer

The assistant answers from:

```text
FAQs

Knowledge Base

Products

Categories
```

before using Gemini.

This reduces cost and improves accuracy.

---

# Security Features

Implemented:

```text
Password Hashing

JWT Authentication

Refresh Tokens

Protected Routes

Role Authorization

Input Validation

Rate Limiting

CORS Protection

Helmet Security

Secure Cookies
```

---

# Future Improvements

Potential Extensions:

```text
Stripe Integration

Apple Pay

Push Notifications

Restaurant Branches

Multi Restaurant Support

Delivery Drivers App

Inventory Management

Sales Reports Export

AI Order Recommendations

Admin Activity Monitoring
```

---

# Evaluation Notes

This project was designed as a production-oriented MVP rather than a simple prototype.

Special focus was placed on:

```text
Scalable Architecture

Clean Code

Security

Realtime Features

AI Integration

Admin Experience

Developer Experience

Documentation Quality
```

---

# Final Verification

Before submission verify:

```text
Backend Starts Successfully

Frontend Starts Successfully

Database Connected

Seeders Working

Authentication Working

OAuth Working

PayPal Working

Socket.IO Working

Notifications Working

AI Assistant Working

Arabic Language Working

English Language Working

Admin Dashboard Working

No Mocked Data

No Runtime Errors
```

---

# Author

Full Stack Developer Assessment Project

Built using:

```text
React
Node.js
Express
MongoDB
Socket.IO
Gemini AI
PayPal
```

---

# Project Status

✅ MVP Complete

✅ Backend Complete

✅ Frontend Complete

✅ API Contracts Defined

✅ Database Designed

✅ Documentation Complete

✅ Ready For Review
