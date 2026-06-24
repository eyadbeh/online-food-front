# API_CONTRACTS.md — PART 4

# Notifications APIs

## Base URL

```http
/api/notifications
```

---

## Get User Notifications

```http
GET /api/notifications
```

### Authentication

Required

### Query Params

```text
page
limit
isRead
```

### Success Response

```json
{
  "success": true,
  "data": {
    "notifications": [
      {
        "_id": "",
        "title": "Order Confirmed",
        "message": "Your order has been confirmed",
        "type": "order_confirmed",
        "isRead": false,
        "createdAt": ""
      }
    ],
    "pagination": {}
  }
}
```

### Frontend Usage

- Notification Dropdown
- Notification Page

---

## Mark Notification As Read

```http
PATCH /api/notifications/:notificationId/read
```

### Authentication

Required

### Success Response

```json
{
  "success": true,
  "message": "Notification marked as read"
}
```

---

## Mark All Notifications As Read

```http
PATCH /api/notifications/read-all
```

### Authentication

Required

### Success Response

```json
{
  "success": true,
  "message": "All notifications marked as read"
}
```

---

## Delete Notification

```http
DELETE /api/notifications/:notificationId
```

### Authentication

Required

---

# Socket.IO Contracts

## Customer Room

```text
user:{userId}
```

---

## Admin Room

```text
admins
```

---

# Customer Events

## order_status_updated

```json
{
  "orderId": "",
  "status": "preparing"
}
```

---

## payment_completed

```json
{
  "orderId": "",
  "paymentId": ""
}
```

---

## payment_failed

```json
{
  "orderId": "",
  "paymentId": ""
}
```

---

## notification_created

```json
{
  "notificationId": "",
  "title": "",
  "message": ""
}
```

---

# Admin Events

## new_order

```json
{
  "orderId": "",
  "customerName": "",
  "total": 350
}
```

---

## order_cancelled

```json
{
  "orderId": ""
}
```

---

## payment_received

```json
{
  "paymentId": "",
  "amount": 350
}
```

---

# AI Assistant APIs

## Base URL

```http
/api/ai
```

---

## Send Message

```http
POST /api/ai/chat
```

### Authentication

Required

### Description

Send user message to Gemini AI Assistant.

### Request Body

```json
{
  "message": "Suggest me burgers"
}
```

### Success Response

```json
{
  "success": true,
  "data": {
    "response": "I recommend Chicken Burger and Beef Burger."
  }
}
```

### Business Logic

```text
Save conversation
Save user message
Save AI response
```

---

# Conversations APIs

## Base URL

```http
/api/conversations
```

---

## Get User Conversations

```http
GET /api/conversations
```

### Authentication

Required

### Success Response

```json
{
  "success": true,
  "data": [
    {
      "_id": "",
      "title": "Burger Recommendations",
      "createdAt": ""
    }
  ]
}
```

---

## Get Conversation Details

```http
GET /api/conversations/:conversationId
```

### Authentication

Required

### Success Response

```json
{
  "success": true,
  "data": {
    "_id": "",
    "messages": []
  }
}
```

---

## Delete Conversation

```http
DELETE /api/conversations/:conversationId
```

### Authentication

Required

---

# Messages APIs

## Base URL

```http
/api/messages
```

---

## Get Conversation Messages

```http
GET /api/messages/:conversationId
```

### Authentication

Required

---

# FAQ APIs

## Base URL

```http
/api/faqs
```

---

## Get FAQs

```http
GET /api/faqs
```

### Authentication

Not Required

### Success Response

```json
{
  "success": true,
  "data": [
    {
      "_id": "",
      "question": {
        "en": "How long does delivery take?",
        "ar": "كم يستغرق التوصيل؟"
      },
      "answer": {
        "en": "Usually 30-45 minutes.",
        "ar": "عادة من 30 إلى 45 دقيقة."
      }
    }
  ]
}
```

---

# Admin FAQ APIs

## Create FAQ

```http
POST /api/admin/faqs
```

### Authentication

Admin Required

### Request Body

```json
{
  "question": {
    "en": "",
    "ar": ""
  },
  "answer": {
    "en": "",
    "ar": ""
  }
}
```

---

## Update FAQ

```http
PUT /api/admin/faqs/:faqId
```

---

## Delete FAQ

```http
DELETE /api/admin/faqs/:faqId
```

---

# AI Knowledge Base APIs

## Base URL

```http
/api/admin/knowledge-base
```

### Authentication

Admin Required

---

## Get Knowledge Entries

```http
GET /api/admin/knowledge-base
```

---

## Create Knowledge Entry

```http
POST /api/admin/knowledge-base
```

### Request Body

```json
{
  "title": "Delivery Policy",
  "content": "Orders are delivered within 45 minutes."
}
```

---

## Update Knowledge Entry

```http
PUT /api/admin/knowledge-base/:knowledgeId
```

---

## Delete Knowledge Entry

```http
DELETE /api/admin/knowledge-base/:knowledgeId
```

---

# AI Assistant Context Rules

The AI Assistant should prioritize:

```text
1. FAQs
2. Knowledge Base
3. Menu Products
4. Categories
5. General Gemini Response
```

---

# Suggested AI Prompts

Supported Examples:

```text
Show me burgers

What are today's offers?

Recommend a pizza

What is the delivery time?

What payment methods are available?

Show products under 200 EGP

What are your best rated meals?
```

---

# Frontend Integration Rules

Notification Bell

```http
GET /api/notifications
PATCH /api/notifications/:notificationId/read
PATCH /api/notifications/read-all
```

---

AI Chat Widget

```http
POST /api/ai/chat
GET /api/conversations
GET /api/conversations/:conversationId
```

---

FAQ Page

```http
GET /api/faqs
```

---

# Realtime Integration Rules

When any order status changes:

```text
1. Create Notification
2. Emit Socket Event
3. Update Frontend Notification Counter
4. Update Order Tracking Page
```

---

# AI Verification Checklist

Verify:

```text
Notifications belong to correct user

Unread count updates correctly

Socket events delivered correctly

Conversation ownership validation works

Messages linked to conversation correctly

Knowledge Base entries retrievable

FAQ retrieval works correctly
```

---

# Critical AI Rule

Before implementation completion:

Verify AI Assistant can answer:

```text
Delivery questions

Menu questions

Pricing questions

FAQ questions

Restaurant policy questions
```

Without directly querying Gemini when an answer already exists in:

```text
FAQs Collection

Knowledge Base Collection
```

The AI Agent must use local knowledge first, Gemini second.

```

```
