# 🧪 Postman Testing Guide — Event Registration System

Base URL: `http://localhost:5000`

## 🔁 Recommended Testing Order

1. Login as default admin
2. Create an event (admin)
3. Register a normal user
4. Login as user
5. Browse events (public)
6. Register user for the event
7. View my registrations
8. Test duplicate registration (should fail)
9. Test capacity limit (should fail when full)
10. Cancel registration
11. Test admin-only routes with user token (should fail with 403)
12. Update / delete event (admin)

---

## 🔐 Using Authorization Tokens in Postman

Every private route needs the JWT in the request header:

1. In Postman open the request → **Headers** tab.
2. Add: key = `Authorization`, value = `Bearer <your token>`

Or use the **Authorization** tab → Type: **Bearer Token** → paste the token.

Tokens are returned by the register and login endpoints in `data.token`.

---

## 1️⃣ Login as Default Admin

**POST** `/api/auth/login`

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```

**Response — 200 OK**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "665f1a2b3c4d5e6f7a8b9c0d",
      "name": "System Admin",
      "email": "admin@example.com",
      "role": "admin"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

➡️ Copy the token — this is your **ADMIN_TOKEN**.

---

## 2️⃣ Create an Event (Admin only)

**POST** `/api/events`
Header: `Authorization: Bearer <ADMIN_TOKEN>`

```json
{
  "title": "Tech Conference 2026",
  "description": "A full-day conference on backend development, cloud and AI.",
  "date": "2026-08-15",
  "time": "10:00 AM",
  "location": "Expo Centre, Karachi",
  "capacity": 2
}
```

**Response — 201 Created**
```json
{
  "success": true,
  "message": "Event created successfully",
  "data": {
    "_id": "665f2b3c4d5e6f7a8b9c0d1e",
    "title": "Tech Conference 2026",
    "description": "A full-day conference on backend development, cloud and AI.",
    "date": "2026-08-15T00:00:00.000Z",
    "time": "10:00 AM",
    "location": "Expo Centre, Karachi",
    "capacity": 2,
    "createdBy": "665f1a2b3c4d5e6f7a8b9c0d",
    "createdAt": "2026-07-04T09:00:00.000Z",
    "updatedAt": "2026-07-04T09:00:00.000Z"
  }
}
```

> Tip: use a small capacity (like 2) so you can easily test the "event full" validation later.

---

## 3️⃣ Register a Normal User

**POST** `/api/auth/register`

```json
{
  "name": "Ali Khan",
  "email": "ali@example.com",
  "password": "secret123"
}
```

**Response — 201 Created**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "665f3c4d5e6f7a8b9c0d1e2f",
      "name": "Ali Khan",
      "email": "ali@example.com",
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

➡️ Copy the token — this is your **USER_TOKEN**.

**Validation error example** (invalid email) — **400 Bad Request**:
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "email", "message": "Please provide a valid email address" }
  ]
}
```

---

## 4️⃣ Get All Events (Public, with pagination & search)

**GET** `/api/events?page=1&limit=10&search=tech`

**Response — 200 OK**
```json
{
  "success": true,
  "count": 1,
  "pagination": { "total": 1, "page": 1, "limit": 10, "totalPages": 1 },
  "data": [
    {
      "_id": "665f2b3c4d5e6f7a8b9c0d1e",
      "title": "Tech Conference 2026",
      "location": "Expo Centre, Karachi",
      "capacity": 2,
      "createdBy": { "_id": "...", "name": "System Admin", "email": "admin@example.com" }
    }
  ]
}
```

**GET** `/api/events/665f2b3c4d5e6f7a8b9c0d1e` also returns `registeredCount` and `availableSeats`.

---

## 5️⃣ Register for an Event (User)

**POST** `/api/registrations`
Header: `Authorization: Bearer <USER_TOKEN>`

```json
{
  "eventId": "665f2b3c4d5e6f7a8b9c0d1e"
}
```

**Response — 201 Created**
```json
{
  "success": true,
  "message": "Registered for event successfully",
  "data": {
    "_id": "665f4d5e6f7a8b9c0d1e2f3a",
    "user": "665f3c4d5e6f7a8b9c0d1e2f",
    "event": "665f2b3c4d5e6f7a8b9c0d1e",
    "status": "confirmed",
    "registrationDate": "2026-07-04T09:05:00.000Z"
  }
}
```

**Duplicate registration** — **400 Bad Request**:
```json
{ "success": false, "message": "You are already registered for this event" }
```

**Event full** — **400 Bad Request**:
```json
{ "success": false, "message": "Event is full. Registration closed." }
```

**No token** — **401 Unauthorized**:
```json
{ "success": false, "message": "Not authorized, no token provided" }
```

---

## 6️⃣ Get My Registrations

**GET** `/api/registrations/my`
Header: `Authorization: Bearer <USER_TOKEN>`

**Response — 200 OK**
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "665f4d5e6f7a8b9c0d1e2f3a",
      "status": "confirmed",
      "event": {
        "_id": "665f2b3c4d5e6f7a8b9c0d1e",
        "title": "Tech Conference 2026",
        "date": "2026-08-15T00:00:00.000Z",
        "time": "10:00 AM",
        "location": "Expo Centre, Karachi"
      }
    }
  ]
}
```

---

## 7️⃣ Cancel Registration

**DELETE** `/api/registrations/665f4d5e6f7a8b9c0d1e2f3a`
Header: `Authorization: Bearer <USER_TOKEN>`

**Response — 200 OK**
```json
{
  "success": true,
  "message": "Registration cancelled successfully",
  "data": { "_id": "665f4d5e6f7a8b9c0d1e2f3a", "status": "cancelled" }
}
```

**Cancelling someone else's registration** — **403 Forbidden**:
```json
{ "success": false, "message": "Not authorized to cancel this registration" }
```

---

## 8️⃣ Authorization Failure Tests

**POST** `/api/events` with **USER_TOKEN** — **403 Forbidden**:
```json
{ "success": false, "message": "Role 'user' is not authorized to access this route" }
```

**GET** `/api/events/invalid-id-123` — **400 Bad Request**:
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "id", "message": "Invalid ID format (must be a valid MongoDB ObjectId)" }
  ]
}
```

**GET** `/api/events/665f00000000000000000000` (valid ObjectId, non-existent) — **404 Not Found**:
```json
{ "success": false, "message": "Event not found" }
```

---

## 9️⃣ Update & Delete Event (Admin)

**PUT** `/api/events/:id` — Header: `Authorization: Bearer <ADMIN_TOKEN>`
```json
{ "capacity": 100, "location": "New Venue Hall A" }
```
Response: **200 OK** with updated event.

**DELETE** `/api/events/:id` — **200 OK**:
```json
{ "success": true, "message": "Event and its registrations deleted successfully" }
```
