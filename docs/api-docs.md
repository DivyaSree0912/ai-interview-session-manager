# API Documentation

---

# 1. Create Session

## Endpoint

POST `/api/session/create`

---

## Description

Creates a new interview session.

---

## Response Example

```json
{
  "success": true,
  "message": "Session Created Successfully"
}
```

---

# 2. Get Session Details

## Endpoint

GET `/api/session/:sessionId`

---

## Description

Fetches session details using session ID.

---

## Response Example

```json
{
  "success": true,
  "session": {}
}
```

---

# 3. Update Session Status

## Endpoint

PATCH `/api/session/:sessionId/status`

---

## Description

Updates interview session lifecycle state.

---

## Request Body

```json
{
  "status": "IN_PROGRESS"
}
```

---

## Valid Status Values

- CREATED
- IN_PROGRESS
- PAUSED
- COMPLETED
- FAILED
- EXPIRED

---

## Response Example

```json
{
  "success": true,
  "message": "Session Status Updated"
}
```

---

# 4. Save Interview Answer

## Endpoint

POST `/api/session/:sessionId/answer`

---

## Description

Stores interview question and candidate response.

---

## Request Body

```json
{
  "question": "Tell me about yourself",
  "response": "I am a backend developer"
}
```

---

## Response Example

```json
{
  "success": true,
  "message": "Answer Saved Successfully"
}
```

---

# Validation Rules

- Answers cannot be added after session completion.
- Invalid session IDs return 404.
- Invalid status values return 400.

---

# Testing Tool

Thunder Client (VS Code Extension)