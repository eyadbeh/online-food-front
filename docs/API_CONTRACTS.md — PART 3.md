# API_CONTRACTS.md — PART 3

# Checkout APIs

## Base URL

```http
/api/checkout
```

---

## Validate Checkout

```http
POST /api/checkout/validate
```

### Authentication

Required

### Description

Validate cart, address, coupon, delivery zone and calculate final order totals before creating order.

### Request Body

```json
{
  "addressId": "ADDRESS_ID",
  "couponCode": "WELCOME10"
}
```

### Success Response

```json
{
  "success": true,
  "data": {
    "subtotal": 350,
    "discount": 35,
    "deliveryFee": 25,
    "total": 340,
    "zone": {
      "_id": "",
      "name": "Maadi"
    }
  }
}
```

### Validation Rules

- Cart must not be empty
- Address must belong to authenticated user
- Products must be available
- Coupon must be valid

---

# Orders APIs

## Base URL

```http
/api/orders
```

---

## Create Order

```http
POST /api/orders
```

### Authentication

Required

### Request Body

```json
{
  "addressId": "ADDRESS_ID",
  "couponCode": "WELCOME10",
  "paymentMethod": "paypal"
}
```

### Success Response

```json
{
  "success": true,
  "message": "Order created successfully",
  "data": {
    "orderId": "ORDER_ID",
    "status": "pending"
  }
}
```

### Business Logic

```text
1. Validate Cart
2. Validate Address
3. Validate Coupon
4. Calculate Delivery Fee
5. Create Order
6. Create Payment Record
7. Clear Cart
8. Create Notification
9. Emit Socket Event
10. Create Audit Log
```

---

## Get User Orders

```http
GET /api/orders
```

### Authentication

Required

### Query Params

```text
page
limit
status
sortBy
sortOrder
```

### Success Response

```json
{
  "success": true,
  "data": {
    "orders": [],
    "pagination": {}
  }
}
```

---

## Get Order Details

```http
GET /api/orders/:orderId
```

### Authentication

Required

### Success Response

```json
{
  "success": true,
  "data": {
    "_id": "",
    "status": "preparing",
    "subtotal": 300,
    "deliveryFee": 25,
    "discount": 10,
    "total": 315,
    "items": [],
    "payment": {},
    "address": {}
  }
}
```

---

## Cancel Order

```http
PATCH /api/orders/:orderId/cancel
```

### Authentication

Required

### Rules

```text
Only pending orders can be cancelled
```

### Success Response

```json
{
  "success": true,
  "message": "Order cancelled successfully"
}
```

---

## Track Order

```http
GET /api/orders/:orderId/tracking
```

### Authentication

Required

### Success Response

```json
{
  "success": true,
  "data": {
    "status": "out_for_delivery",
    "timeline": [
      {
        "status": "pending",
        "timestamp": ""
      },
      {
        "status": "confirmed",
        "timestamp": ""
      }
    ]
  }
}
```

---

# Coupon APIs

## Base URL

```http
/api/coupons
```

---

## Validate Coupon

```http
POST /api/coupons/validate
```

### Authentication

Required

### Request Body

```json
{
  "couponCode": "WELCOME10"
}
```

### Success Response

```json
{
  "success": true,
  "data": {
    "coupon": {
      "code": "WELCOME10",
      "type": "percentage",
      "value": 10
    }
  }
}
```

### Validation Rules

```text
Coupon exists
Coupon active
Coupon not expired
Usage limit not exceeded
Minimum order amount satisfied
```

---

# Admin Coupon APIs

## Create Coupon

```http
POST /api/admin/coupons
```

### Authentication

Admin Required

### Request Body

```json
{
  "code": "WELCOME10",
  "type": "percentage",
  "value": 10,
  "minimumOrderAmount": 200,
  "usageLimit": 100,
  "expiresAt": "2026-12-31"
}
```

---

## Update Coupon

```http
PUT /api/admin/coupons/:couponId
```

---

## Delete Coupon

```http
DELETE /api/admin/coupons/:couponId
```

---

## Get Coupons

```http
GET /api/admin/coupons
```

---

# Delivery Zones APIs

## Base URL

```http
/api/delivery-zones
```

---

## Get Delivery Zones

```http
GET /api/delivery-zones
```

### Authentication

Admin Required

### Success Response

```json
{
  "success": true,
  "data": []
}
```

---

## Create Delivery Zone

```http
POST /api/delivery-zones
```

### Authentication

Admin Required

### Request Body

```json
{
  "name": "Maadi",
  "deliveryFee": 25,
  "estimatedMinutes": 45,
  "isDefault": false
}
```

### Validation Rules

```text
Only one default zone allowed
```

---

## Update Delivery Zone

```http
PUT /api/delivery-zones/:zoneId
```

---

## Delete Delivery Zone

```http
DELETE /api/delivery-zones/:zoneId
```

---

## Set Default Zone

```http
PATCH /api/delivery-zones/:zoneId/default
```

### Rules

```text
Unset previous default zone automatically
```

---

# Payments APIs

## Base URL

```http
/api/payments
```

---

# Cash On Delivery

## Create COD Payment

```http
POST /api/payments/cod
```

### Authentication

Required

### Request Body

```json
{
  "orderId": "ORDER_ID"
}
```

### Success Response

```json
{
  "success": true,
  "message": "Cash on delivery selected"
}
```

---

# PayPal Integration

## Create PayPal Payment

```http
POST /api/payments/paypal/create
```

### Authentication

Required

### Request Body

```json
{
  "orderId": "ORDER_ID"
}
```

### Success Response

```json
{
  "success": true,
  "data": {
    "approvalUrl": "PAYPAL_URL"
  }
}
```

### Frontend Action

```text
Redirect user to PayPal approvalUrl
```

---

## Execute PayPal Payment

```http
POST /api/payments/paypal/execute
```

### Authentication

Required

### Request Body

```json
{
  "paymentId": "",
  "payerId": "",
  "orderId": ""
}
```

### Success Response

```json
{
  "success": true,
  "message": "Payment completed successfully"
}
```

### Business Logic

```text
Update payment status
Update order status
Create notification
Emit realtime event
Create audit log
```

---

# Admin Order APIs

## Get All Orders

```http
GET /api/admin/orders
```

### Authentication

Admin Required

### Query Params

```text
page
limit
status
search
dateFrom
dateTo
```

---

## Get Order Details

```http
GET /api/admin/orders/:orderId
```

---

## Update Order Status

```http
PATCH /api/admin/orders/:orderId/status
```

### Request Body

```json
{
  "status": "preparing"
}
```

### Allowed Statuses

```text
pending
confirmed
preparing
out_for_delivery
delivered
cancelled
```

### Business Logic

```text
Update order
Create notification
Emit socket event
Create audit log
```

---

# Realtime Events

Customer Receives

```text
order_status_updated
payment_completed
payment_failed
```

Admin Receives

```text
new_order
order_cancelled
payment_received
```

---

# Frontend Integration Rules

Checkout Page

```http
POST /api/checkout/validate
POST /api/orders
```

Orders Page

```http
GET /api/orders
GET /api/orders/:orderId
PATCH /api/orders/:orderId/cancel
```

Coupon Input

```http
POST /api/coupons/validate
```

PayPal Flow

```http
POST /api/payments/paypal/create
POST /api/payments/paypal/execute
```

Admin Orders Dashboard

```http
GET /api/admin/orders
PATCH /api/admin/orders/:orderId/status
```

---

# AI Verification Checklist

Verify:

```text
Order references valid user

Order references valid address

Order references valid products

Order references valid payment

Order references valid coupon
```

Verify:

```text
Delivery fee calculation works

Coupon discount calculation works

Final order total is correct

Cart clears after order creation

Notifications created after order creation

Socket events emitted correctly

Audit logs created correctly
```

---

# Critical Integration Rule

Before marking implementation complete:

Verify that every order status change triggers:

1. Database Update
2. Notification Creation
3. Socket.IO Event
4. Audit Log Creation
5. Frontend Realtime Update

No order status update should bypass these integrations.

```

```
