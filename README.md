# AI Voice Interview System — Session Manager Backend

## Project Overview

This project is a backend-based Interview Session Manager built for an AI Voice Interview System.

The system manages the complete interview lifecycle including:

- Session Creation
- Session Tracking
- Session Status Management
- Answer Storage
- Interrupted Session Handling
- Session Completion Management

The backend is built using Node.js, Express.js, MongoDB, and Mongoose.

---

# Features

## Session Management
- Create interview sessions
- Fetch session details
- Track current interview progress

## Lifecycle Control
- CREATED
- IN_PROGRESS
- PAUSED
- COMPLETED
- FAILED
- EXPIRED

## Answer Tracking
- Store interview questions and responses
- Automatically update question progress

## Interrupted Session Handling
- Pause sessions
- Track reconnect attempts

## Completion Enforcement
- Prevent answer submission after session completion

---

# Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Thunder Client
- UUID

---

# Project Structure

```bash
Backend/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── sessionController.js
│
├── models/
│   └── Session.js
│
├── routes/
│   └── sessionRoutes.js
│
├── docs/
│   ├── api-docs.md
│   ├── workflow.md
│   └── session_data_planning.md
│
├── .env
├── package.json
├── package-lock.json
├── server.js
```

---

# API Endpoints

## Create Session

POST `/api/session/create`

---

## Get Session

GET `/api/session/:sessionId`

---

## Update Session Status

PATCH `/api/session/:sessionId/status`

---

## Save Interview Answer

POST `/api/session/:sessionId/answer`

---

# Session Workflow

CREATED  
↓  
IN_PROGRESS  
↓  
PAUSED  
↓  
COMPLETED

---

# Setup Instructions

## 1. Clone Repository

```bash
git clone <repository-link>
```

## 2. Install Dependencies

```bash
npm install
```

## 3. Create .env File

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

## 4. Run Server

```bash
npm run dev
```

---

# Testing

API testing was performed using Thunder Client in VS Code.

---

# Future Improvements

- AI-based interview evaluation
- Authentication system
- Real-time voice processing
- WebSocket integration
- Dashboard analytics

---
# API Testing Screenshots

## Create Session
![Create Session](screenshots/create-session.png)

---

## Get Session
![Get Session](screenshots/get-session.png)

---

## Update Session Status
![Update Status](screenshots/update-status.png)

---

## Save Interview Answer
![Save Answer](screenshots/save-answer.png)

---

## Completion Validation
![Validation](screenshots/validation.png)

---
# Author

Divya Sree