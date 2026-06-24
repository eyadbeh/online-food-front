# AI_EXECUTION_PLAN.md

# Food Ordering System MVP

## AI Agent Master Execution Plan

---

# Mission

Build a complete production-ready MVP Food Ordering System using:

Backend:

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Refresh Tokens
- Passport OAuth
- Joi
- Socket.IO
- Cloudinary
- Gemini AI

Frontend:

- React
- Vite
- React Router
- Redux Toolkit
- Material UI
- Axios
- i18next
- Socket.IO Client

---

# Important Rules

Before implementing:

```text
Read completely:

DATABASE_SCHEMA.md

BACKEND_ARCHITECTURE.md

BACKEND_IMPLEMENTATION_GUIDE.md

FRONTEND_IMPLEMENTATION_GUIDE.md

API_CONTRACTS.md
```

Do not start coding before understanding all files.

---

# Critical Project Rules

```text
No mock APIs

No fake data

No hardcoded products

No hardcoded users

No business logic inside routes

No business logic inside controllers

Business logic belongs only in services
```

---

# Folder Verification

Verify structure before implementation.

Backend:

```text
backend/
```

Frontend:

```text
frontend/
```

---

# Phase 1

## Backend Foundation

Goal:

Create project structure.

Tasks:

```text
Create Express server

Connect MongoDB

Create environment configuration

Create global error handler

Create logger

Create middlewares

Create route registration

Create services layer

Create validations layer
```

Deliverables:

```text
Server boots successfully

Database connected

No runtime errors
```

---

# Phase 2

## Database Models

Goal:

Implement all schemas.

Collections:

```text
users

admins

products

categories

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

Tasks:

```text
Create Mongoose Schemas

Create indexes

Create virtuals

Create timestamps

Create relations
```

Verification:

```text
All collections created

Relations valid
```

---

# Phase 3

## Authentication Module

Goal:

Implement complete authentication system.

Features:

```text
Register

Login

JWT

Refresh Token

Logout

Email Verification

Forgot Password

Reset Password

Google OAuth

GitHub OAuth

Profile Management
```

Verification:

```text
Protected routes working

OAuth working

Refresh tokens working
```

---

# Phase 4

## Categories Module

Tasks:

```text
CRUD Categories

Cloudinary image upload
```

Verification:

```text
Admin CRUD works

Frontend consumes API
```

---

# Phase 5

## Products Module

Tasks:

```text
CRUD Products

Product Gallery

Featured Products

Availability Toggle

Search

Filters

Pagination

Sorting
```

Verification:

```text
Menu page working
```

---

# Phase 6

## Reviews Module

Tasks:

```text
Create Review

Update Review

Delete Review

Rating Calculation
```

Rules:

```text
One review per user per product

Delivered orders only
```

---

# Phase 7

## Wishlist Module

Tasks:

```text
Add Favorite

Remove Favorite

List Favorites
```

Rules:

```text
Prevent duplicates
```

---

# Phase 8

## Cart Module

Tasks:

```text
Add To Cart

Update Cart

Delete Item

Clear Cart
```

Rules:

```text
One cart per user

Auto totals calculation
```

---

# Phase 9

## Address Module

Tasks:

```text
Create Address

Update Address

Delete Address

Set Default Address
```

Rules:

```text
One default address only
```

---

# Phase 10

## Coupon Module

Tasks:

```text
Coupon CRUD

Coupon Validation

Usage Tracking
```

Rules:

```text
Expiration

Minimum amount

Usage limits
```

---

# Phase 11

## Delivery Zones Module

Tasks:

```text
CRUD Delivery Zones

Default Zone

Dynamic Delivery Fee
```

Rules:

```text
Fallback to default zone
```

---

# Phase 12

## Checkout Module

Tasks:

```text
Validate Checkout

Calculate Totals

Apply Coupon

Apply Delivery Fee
```

Verification:

```text
Totals accurate
```

---

# Phase 13

## Payments Module

Tasks:

```text
Cash On Delivery

PayPal Integration
```

Verification:

```text
Payment records created

Order status updated
```

---

# Phase 14

## Orders Module

Tasks:

```text
Create Order

Track Order

Cancel Order

Update Status
```

Statuses:

```text
pending

confirmed

preparing

out_for_delivery

delivered

cancelled
```

Rules:

```text
Status changes trigger:

Notification

Socket Event

Audit Log
```

---

# Phase 15

## Notifications Module

Tasks:

```text
Create Notification

Mark Read

Realtime Updates
```

Verification:

```text
Socket notifications working
```

---

# Phase 16

## AI Assistant Module

Tasks:

```text
Gemini Integration

Conversation History

Messages Storage

Knowledge Base Integration

FAQ Integration
```

Priority Order:

```text
FAQs

Knowledge Base

Products

Categories

Gemini
```

Verification:

```text
AI responds correctly
```

---

# Phase 17

## Admin Dashboard

Modules:

```text
Dashboard Stats

Orders Management

Products Management

Categories Management

Users Management

Admin Management

Coupons Management

Delivery Zones

Settings

Audit Logs
```

Verification:

```text
All widgets functional
```

---

# Phase 18

## Analytics Module

Tasks:

```text
Revenue Analytics

Order Analytics

Top Products

Top Customers
```

Verification:

```text
Numbers calculated from real data
```

---

# Phase 19

## Frontend Foundation

Tasks:

```text
Vite Setup

Redux Toolkit

Axios

React Router

Material UI

i18next
```

Verification:

```text
Project builds successfully
```

---

# Phase 20

## Frontend Pages

Customer Pages:

```text
Home

Menu

Product Details

Cart

Checkout

Orders

Order Tracking

Favorites

Notifications

AI Assistant

Profile

Addresses

Login

Register
```

Admin Pages:

```text
Dashboard

Products

Categories

Orders

Users

Admins

Coupons

Delivery Zones

Settings

Audit Logs

FAQs

Knowledge Base
```

---

# Phase 21

## API Integration

Tasks:

```text
Connect every frontend page

Connect Redux

Connect Axios

Connect Protected Routes
```

Critical Rule:

```text
No frontend page should use mocked data
```

---

# Phase 22

## Realtime Integration

Tasks:

```text
Socket.IO Client

Order Updates

Notifications
```

Verification:

```text
Realtime events received
```

---

# Phase 23

## Internationalization

Languages:

```text
English

Arabic
```

Tasks:

```text
Translate UI

RTL Support

Language Switcher
```

Verification:

```text
Entire UI works in both languages
```

---

# Phase 24

## Seeders

Create:

```text
Default Admin

Categories

Products

FAQs

Settings

Delivery Zones
```

Verification:

```text
npm run seed works
```

---

# Phase 25

## Postman

Tasks:

```text
Create Collection

Create Environment

Export Collection
```

Verification:

```text
All APIs tested
```

---

# Phase 26

## README

Generate:

```text
Project Overview

Features

Tech Stack

Installation

Environment Variables

API Documentation

Seeders

Running Project

Screenshots Placeholders

Future Improvements
```

---

# Final Verification Checklist

The AI Agent MUST verify:

```text
Backend builds successfully

Frontend builds successfully

Database connected

Seeders working

OAuth working

JWT working

Refresh tokens working

Email verification working

Forgot password working

Cloudinary working

PayPal working

Socket.IO working

AI assistant working

Notifications working

Analytics working

Audit logs working

Arabic language working

English language working

Responsive UI working
```

---

# Completion Rule

The project is NOT complete until:

```text
Every collection is connected

Every endpoint is implemented

Every frontend page consumes real APIs

Every module passes verification

No TODOs remain

No mocked data remains

No broken imports exist

No runtime errors exist

No unconnected modules exist
```

Generate a final implementation report before marking the project complete.
