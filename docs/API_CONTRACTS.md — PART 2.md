# API_CONTRACTS.md — PART 2

## Reviews APIs

### Base URL

```http
/api/reviews
```

---

### Get Product Reviews

```http
GET /api/reviews/product/:productId
```

#### Authentication

Not Required

#### Query Params

```text
page
limit
sortBy
sortOrder
```

#### Success Response

```json
{
  "success": true,
  "data": {
    "reviews": [
      {
        "_id": "",
        "rating": 5,
        "comment": "Amazing food",
        "user": {
          "_id": "",
          "firstName": "Eyad",
          "avatar": ""
        },
        "createdAt": ""
      }
    ],
    "pagination": {}
  }
}
```

#### Frontend Usage

- Product Details Page

---

### Create Review

```http
POST /api/reviews
```

#### Authentication

Customer Required

#### Request Body

```json
{
  "productId": "PRODUCT_ID",
  "rating": 5,
  "comment": "Amazing burger"
}
```

#### Validation

```text
rating: 1 → 5
comment: max 500 chars
```

#### Rules

```text
One review per product per user
Only delivered orders can be reviewed
```

#### Success Response

```json
{
  "success": true,
  "message": "Review created successfully"
}
```

---

### Update Review

```http
PUT /api/reviews/:reviewId
```

#### Authentication

Owner Only

#### Request Body

```json
{
  "rating": 4,
  "comment": "Updated review"
}
```

---

### Delete Review

```http
DELETE /api/reviews/:reviewId
```

#### Authentication

Owner Or Admin

---

# Wishlist APIs

## Base URL

```http
/api/wishlist
```

---

### Get Wishlist

```http
GET /api/wishlist
```

#### Authentication

Required

#### Success Response

```json
{
  "success": true,
  "data": {
    "items": []
  }
}
```

---

### Add To Wishlist

```http
POST /api/wishlist/:productId
```

#### Authentication

Required

#### Success Response

```json
{
  "success": true,
  "message": "Added to wishlist"
}
```

#### Rules

```text
Prevent duplicates
```

---

### Remove From Wishlist

```http
DELETE /api/wishlist/:productId
```

#### Authentication

Required

#### Success Response

```json
{
  "success": true,
  "message": "Removed from wishlist"
}
```

---

# Cart APIs

## Base URL

```http
/api/cart
```

---

### Get Cart

```http
GET /api/cart
```

#### Authentication

Required

#### Success Response

```json
{
  "success": true,
  "data": {
    "_id": "",
    "items": [
      {
        "product": {},
        "quantity": 2,
        "price": 100,
        "subtotal": 200
      }
    ],
    "subtotal": 200,
    "totalItems": 2
  }
}
```

---

### Add Item To Cart

```http
POST /api/cart/items
```

#### Authentication

Required

#### Request Body

```json
{
  "productId": "PRODUCT_ID",
  "quantity": 2
}
```

#### Rules

```text
If item exists:
Increase quantity
```

#### Success Response

```json
{
  "success": true,
  "message": "Item added to cart"
}
```

---

### Update Cart Item

```http
PUT /api/cart/items/:itemId
```

#### Request Body

```json
{
  "quantity": 3
}
```

#### Validation

```text
quantity >= 1
```

---

### Remove Cart Item

```http
DELETE /api/cart/items/:itemId
```

#### Success Response

```json
{
  "success": true,
  "message": "Item removed"
}
```

---

### Clear Cart

```http
DELETE /api/cart
```

#### Success Response

```json
{
  "success": true,
  "message": "Cart cleared"
}
```

---

# Address APIs

## Base URL

```http
/api/addresses
```

---

### Get User Addresses

```http
GET /api/addresses
```

#### Authentication

Required

#### Success Response

```json
{
  "success": true,
  "data": [
    {
      "_id": "",
      "label": "Home",
      "recipientName": "Eyad",
      "phone": "01000000000",
      "city": "Cairo",
      "area": "Maadi",
      "street": "Street 10",
      "building": "12",
      "floor": "3",
      "apartment": "15",
      "isDefault": true
    }
  ]
}
```

---

### Get Single Address

```http
GET /api/addresses/:addressId
```

#### Authentication

Required

---

### Create Address

```http
POST /api/addresses
```

#### Authentication

Required

#### Request Body

```json
{
  "label": "Home",
  "recipientName": "Eyad",
  "phone": "01000000000",
  "city": "Cairo",
  "area": "Maadi",
  "street": "Street 10",
  "building": "12",
  "floor": "3",
  "apartment": "15",
  "notes": "Near Metro"
}
```

#### Validation

```text
label required
recipientName required
phone required
city required
area required
street required
```

#### Success Response

```json
{
  "success": true,
  "message": "Address created successfully"
}
```

---

### Update Address

```http
PUT /api/addresses/:addressId
```

#### Authentication

Required

---

### Delete Address

```http
DELETE /api/addresses/:addressId
```

#### Authentication

Required

#### Rules

```text
Cannot delete address used in active order
```

---

### Set Default Address

```http
PATCH /api/addresses/:addressId/default
```

#### Authentication

Required

#### Success Response

```json
{
  "success": true,
  "message": "Default address updated"
}
```

---

# Business Rules For AI Agent

## Reviews

```text
Recalculate product average rating after:
- create review
- update review
- delete review
```

---

## Wishlist

```text
Prevent duplicate products
```

---

## Cart

```text
One active cart per user
```

```text
Subtotal recalculates automatically
```

```text
Total items recalculates automatically
```

```text
Product availability checked before adding
```

---

## Addresses

```text
One default address only
```

```text
Setting new default address
must unset previous default
```

```text
Address ownership validation required
```

---

# Frontend Integration Rules

### Cart Page

```http
GET /api/cart
POST /api/cart/items
PUT /api/cart/items/:itemId
DELETE /api/cart/items/:itemId
```

---

### Wishlist Page

```http
GET /api/wishlist
POST /api/wishlist/:productId
DELETE /api/wishlist/:productId
```

---

### Product Details Page

```http
GET /api/reviews/product/:productId
POST /api/reviews
```

---

### Checkout Page

```http
GET /api/addresses
POST /api/addresses
PATCH /api/addresses/:addressId/default
```

---

# AI Verification Checklist

Verify:

```text
Review → Product relation works

Wishlist → Product relation works

Cart → Product relation works

Address → User relation works
```

Verify:

```text
Cart totals are accurate

Review ratings are accurate

Default address logic works

Wishlist duplicates are prevented
```
