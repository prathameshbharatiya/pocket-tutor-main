# API Documentation

## Overview

The Pocket Tutor API provides endpoints for user authentication, chat sessions, user management, and learning progress tracking.

## Base URL

- **Development**: `http://localhost:3001/api`
- **Production**: `https://your-api-domain.com/api`

## Authentication

Most endpoints require authentication via Bearer token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Endpoints

### Authentication

#### POST `/auth/register`
Register a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

**Response:**
```json
{
  "message": "User created successfully",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe"
  }
}
```

#### POST `/auth/login`
Authenticate user and get access token.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "user": {...},
  "session": {...}
}
```

### Chat Sessions

#### POST `/chat/sessions`
Create a new chat session.

**Request Body:**
```json
{
  "subject": "mathematics",
  "title": "Algebra Practice"
}
```

#### GET `/chat/sessions`
Get user's chat sessions with pagination.

**Query Parameters:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 20)

#### GET `/chat/sessions/:id/messages`
Get messages for a specific session.

#### POST `/chat/sessions/:id/messages`
Send a message to the AI tutor.

**Request Body:**
```json
{
  "content": "Can you help me solve quadratic equations?",
  "subject": "mathematics",
  "context": []
}
```

### User Management

#### GET `/user/profile`
Get user's profile information.

#### PUT `/user/profile`
Update user's profile.

**Request Body:**
```json
{
  "name": "New Name",
  "avatar_url": "https://example.com/avatar.jpg"
}
```

#### GET `/user/preferences`
Get user's learning preferences.

#### PUT `/user/preferences`
Update user's learning preferences.

**Request Body:**
```json
{
  "learning_style": "visual",
  "difficulty_level": "intermediate",
  "preferred_subjects": ["mathematics", "physics"],
  "notifications_enabled": true,
  "study_reminders": {
    "daily_goal_minutes": 60,
    "reminder_times": ["09:00", "15:00", "20:00"]
  }
}
```

### Learning Progress

#### GET `/progress/subjects/:subject`
Get progress for a specific subject.

#### GET `/progress/overview`
Get overall learning progress.

#### GET `/progress/timeframe/:period`
Get progress for a specific timeframe (`week`, `month`, `year`).

## Error Responses

All endpoints may return the following error responses:

**400 Bad Request:**
```json
{
  "error": "Validation failed",
  "details": [...]
}
```

**401 Unauthorized:**
```json
{
  "error": "Invalid token"
}
```

**404 Not Found:**
```json
{
  "error": "Resource not found"
}
```

**500 Internal Server Error:**
```json
{
  "error": "Internal server error"
}
```

## Rate Limiting

API requests are limited to 100 requests per 15-minute window per IP address.

## Webhooks

Currently, no webhooks are implemented.

## SDK/Libraries

- **JavaScript/TypeScript**: Use the provided frontend service classes
- **Python**: Use the ai-service client library (coming soon)
- **cURL**: See examples in this documentation