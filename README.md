<h1 align="center">Academic Workload Planner</h1>

<p align="center">
  <strong>Plan assignments. Estimate study hours. Stay ahead of deadlines.</strong>
</p>

<p align="center">
  A full-stack academic productivity platform that helps students understand upcoming workload and track their progress.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Express.js-20232A?style=for-the-badge&logo=express&logoColor=white" alt="Express">
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
</p>

<p align="center">
  <a href="#application-demo">Demo</a> ·
  <a href="#overview">Overview</a> ·
  <a href="#features">Features</a> ·
  <a href="#system-design">System Design</a> ·
  <a href="#api-reference">API</a> ·
  <a href="#getting-started">Getting Started</a>
</p>

---

## Application Demo

### Student Assignment Planner

![Student planner showing three upcoming assignments, estimated study hours, and an overload warning](docs/screenshots/assignment-planner.webp)

*The running planner shows three assignments due within seven days, totaling 25 hours. The workload warning highlights that the estimated hours exceed the application's 20-hour threshold. Students can add assignments, adjust their progress, and remove items from their list.*

### Home Page

![Academic Workload Planner home page with a weekly workload preview and feature overview](docs/screenshots/homepage.webp)

*The landing page introduces assignment tracking and workload planning. Its weekly summary is an illustrative preview.*

### Authentication

![Login screen with username, password, and role selection](docs/screenshots/login.webp)

*The sign-in interface supports student and advisor roles.*

These screenshots were captured from the running application.

---

## Overview

Academic Workload Planner is a web application designed to help students balance assignments and upcoming deadlines. Instead of tracking deadlines alone, students can estimate the hours required for each task, record its difficulty, and monitor its completion status.

The application combines a React interface with an Express REST API and MongoDB persistence. Its student planner calculates a rolling seven-day workload and displays a warning when the estimated workload reaches 20 hours.

An advisor dashboard provides a foundation for aggregate workload reporting. The current backend returns registered-account counts; the dashboard's more advanced workload analytics are a planned integration.

## Features

| Feature | Description |
| --- | --- |
| Assignment tracking | Add course, title, due date, estimated hours and difficulty (1–5) |
| Progress management | Mark assignments as not started, in progress or done; remove completed or unwanted items |
| Rolling workload summary | Count incomplete assignments due in the next seven days and sum their estimated hours |
| Workload warning | Flag an estimated workload of 20 hours or more in the upcoming seven days |
| Account access | Student registration, student and advisor login, logout, and session verification |
| Advisor dashboard | Display registered student and advisor counts; interface prepared for aggregate workload metrics |

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 18, Vite, JavaScript, CSS, React Router |
| Communication | Axios, JSON REST API |
| Backend | Node.js, Express, dotenv, CORS, cookie-parser |
| Data | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT), HTTP-only cookies, bcrypt password hashing |

## System Design

### System Architecture

```mermaid
flowchart LR
    U["Students and advisors"] --> R["React + Vite client"]
    R <-->|"Axios / JSON REST API"| E["Express API"]
    E --> A["Authentication middleware"]
    E --> P["Assignment routes"]
    E --> D["Advisor dashboard route"]
    A <--> M[("MongoDB")]
    P <--> M
    D --> M
```

The React client manages form input, navigation and the student planner's rolling workload summary. Express handles authentication, assignment operations and account counts. Mongoose defines the data models and provides access to MongoDB.

### Use Case Diagram

```mermaid
flowchart LR
    S(["Student"])
    A(["Advisor"])
    subgraph APP["Academic Workload Planner"]
        LOGIN(["Log in / log out"])
        REG(["Register student account"])
        ADD(["Add assignment"])
        VIEW(["View assignments"])
        STATUS(["Update progress"])
        DEL(["Delete assignment"])
        LOAD(["View seven-day workload"])
        WARN(["View workload warning"])
        DASH(["View advisor dashboard"])
        ENROLL(["Create student account"])
    end
    S --> REG
    S --> LOGIN
    S --> ADD
    S --> VIEW
    S --> STATUS
    S --> DEL
    S --> LOAD
    LOAD -.-> WARN
    A --> LOGIN
    A --> DASH
    A --> ENROLL
```

*The advisor account corresponds to the application's admin role. Authenticated users may also access their own assignment planner.*

### Data Model / Class Diagram

```mermaid
classDiagram
    class Student {
        +String username
        +String password
        +String roll
        +String grade
    }
    class Admin {
        +String username
        +String password
    }
    class Assignment {
        +String ownerUsername
        +String course
        +String title
        +Date dueDate
        +Number estHours
        +Number difficulty
        +String status
        +Date createdAt
        +Date updatedAt
    }
    class Book {
        +String name
        +String author
        +String imageUrl
    }
    Student "1" ..> "0..*" Assignment : username ownership
    Admin "1" ..> "0..*" Assignment : username ownership
```

The diagram represents the Mongoose models in the root server. Assignments use an indexed `ownerUsername` field rather than a formal MongoDB foreign-key reference. The `Book` model is retained from an earlier iteration and is not part of the main workload planner.

### Workload Calculation

```mermaid
flowchart TD
    A["Fetch user's assignments"] --> B["Keep incomplete assignments due within 7 days"]
    B --> C["Count assignments and sum estimated hours"]
    C --> D{"Estimated hours at least 20?"}
    D -->|Yes| E["Show workload warning"]
    D -->|No| F["Show manageable workload"]
```

The planner sums the estimated hours of upcoming assignments that are not marked done. The 20-hour threshold is a fixed application heuristic, not a personalized or scientifically validated assessment.

## API Reference

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/auth/register` | Create a student account |
| POST | `/auth/login` | Authenticate a student or advisor |
| GET | `/auth/verify` | Verify the current session |
| GET | `/auth/logout` | Clear the authentication cookie |
| GET | `/assignments` | List assignments for the authenticated username |
| POST | `/assignments` | Create an assignment |
| PATCH | `/assignments/:id` | Update an owned assignment |
| DELETE | `/assignments/:id` | Delete an owned assignment |
| GET | `/dashboard` | Retrieve advisor dashboard account counts |
| POST | `/student/register` | Create a student account as an advisor |

The assignment endpoints use authentication middleware and query filters based on the signed-in username. The dashboard route uses administrator verification. Additional validation and security testing would be required before production deployment.

## Project Structure

```text
Academic_Workload_Planner/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Home.jsx
│   │   │   ├── Books.jsx          # Assignment planner
│   │   │   ├── Dashboard.jsx      # Advisor interface
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── css/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── models/
│   │   ├── Assignment.js
│   │   ├── Student.js
│   │   ├── Admin.js
│   │   └── Book.js
│   ├── routes/
│   │   ├── assignments.js
│   │   ├── auth.js
│   │   ├── student.js
│   │   └── book.js
│   ├── db.js
│   ├── index.js
│   └── package.json
├── docs/
│   └── screenshots/
└── README.md
```

This is the core application layout, excluding generated dependencies and legacy files. Use the root `server/` directory for local development rather than the older nested server inside `client/`.

## Getting Started

### Prerequisites

- Node.js and npm (a supported Node.js release compatible with Vite 5)
- MongoDB instance for local development
- Git

### 1. Clone the repository

```bash
git clone https://github.com/mxhmd15/Academic_Workload_Planner.git
cd Academic_Workload_Planner
```

### 2. Configure the API server

In the first terminal:

```bash
cd server
npm ci
```

Create a local `server/.env` using your own development configuration:

```dotenv
PORT=3001
URL=mongodb://127.0.0.1:27017/academic_workload_planner
Admin_Key=replace_with_a_new_random_secret
Student_Key=replace_with_a_different_random_secret
```

Use distinct, randomly generated signing secrets and never commit real credentials or connection strings. Change the MongoDB URI to match your own database if needed.

```bash
npm run dev
```

The API is configured to listen on port **3001** by default.

### 3. Start the React application

From the repository root, in a second terminal:

```bash
cd client
npm ci
npm run dev
```

Open the Vite development URL printed in the terminal (normally `http://localhost:5173`). The client currently targets the API on `http://localhost:3001`.

Register a student account and use the planner. Advisor accounts require separate provisioning; public registration is intended for students only.

## Engineering Concepts Demonstrated

- Full-stack development with a separated frontend and backend
- Component-based React interfaces and client-side routing
- CRUD operations through REST endpoints
- Data modeling using Mongoose schemas
- JWT-based authentication and password hashing
- Date-range filtering and derived workload calculations
- Asynchronous API requests and error handling

## Roadmap

- Connect the advisor dashboard to backend workload aggregations and course-level difficulty metrics.
- Add configurable workload thresholds and a calendar view.
- Improve server-side input validation and authentication checks.
- Consolidate the legacy backend and add automated tests.
- Add a hosted demonstration and an end-to-end walkthrough.

---

<p align="center">
  Developed by <a href="https://github.com/mxhmd15">Mohammad Amir</a>
</p>
