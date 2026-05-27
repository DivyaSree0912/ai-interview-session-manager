# Interview Session Workflow

---

# Overview

This document explains the interview session lifecycle handled by the backend system.

The system manages:
- session creation
- session tracking
- answer management
- interrupted sessions
- session completion

---

# Session Lifecycle

```text
CREATED
   ↓
IN_PROGRESS
   ↓
PAUSED
   ↓
COMPLETED
```

Additional States:

```text
FAILED
EXPIRED
```

---

# Workflow Explanation

## 1. CREATED

- Session is initialized
- Unique session ID is generated
- Initial session data is stored in MongoDB

---

## 2. IN_PROGRESS

- Interview starts
- `startedAt` timestamp is added
- Current question tracking begins

---

## 3. PAUSED

- Session interruption occurs
- Reconnect count increases
- Session can later resume

---

## 4. COMPLETED

- Interview ends successfully
- `endedAt` timestamp is added
- Answer submission is locked

---

# Answer Management Workflow

```text
Receive Answer
      ↓
Validate Session
      ↓
Store Question + Response
      ↓
Increase Question Counter
      ↓
Save To Database
```

---

# Validation Rules

- Invalid session IDs are rejected
- Invalid status updates are rejected
- Completed sessions cannot accept new answers

---

# Database Used

MongoDB Atlas

---

# Backend Technologies

- Node.js
- Express.js
- MongoDB
- Mongoose