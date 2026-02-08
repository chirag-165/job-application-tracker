# System Architecture

## Overview

The system follows a microservices architecture pattern, prioritizing decoupling and scalability.

## Components

### 1. Frontend (React)
- **Role**: Client-side application.
- **Communication**: Talks ONLY to the API Gateway.
- **Tech**: React, Vite, Axios, Vanilla CSS.

### 2. API Gateway (Node.js/Express)
- **Role**: Reverse proxy and entry point.
- **Responsibilities**:
    - Routing requests to appropriate services (`/auth` -> Auth Service, `/applications` -> Application Service).
    - Future extension: Rate limiting, Authentication verification (Edge auth).

### 3. Auth Service (Node.js/Express)
- **Role**: Identity Provider.
- **Responsibilities**:
    - User registration.
    - Login and JWT issuance.
    - Password hashing (bcrypt).
- **Database**: MongoDB (`auth-db`).

### 4. Application Service (Node.js/Express)
- **Role**: Core business logic.
- **Responsibilities**:
    - Manage job applications (CRUD).
    - **Producer**: Emits `application.status.*` events to RabbitMQ when status changes.
- **Database**: MongoDB (`application-db`).

### 5. Notification Service (Node.js)
- **Role**: Async Consumer.
- **Responsibilities**:
    - Listens to `notification_queue`.
    - Sends alerts (mocked as console logs) to users about status updates.
- **Scaling**: Can run multiple instances to process high volume of notifications.

### 6. Analytics Service (Python)
- **Role**: Data aggregation Worker.
- **Responsibilities**:
    - Listens to `analytics_queue`.
    - Aggregates metrics (Conversion rates, response times).
    - Stores stats in MongoDB (`analytics-db`).
- **Tech**: Python, Pika, PyMongo.

## Data Flow

1.  **User Action**: User updates application status to "Interview".
2.  **API Call**: Frontend -> API Gateway -> Application Service.
3.  **DB Update**: Application Service updates status in MongoDB.
4.  **Event Emission**: Application Service publishes `application.status.interview` event to RabbitMQ `application_events` exchange.
5.  **Fan-out**:
    - RabbitMQ routes event to `notification_queue` (bound by `application.status.#`).
    - RabbitMQ routes event to `analytics_queue` (bound by `application.#`).
6.  **Async Processing**:
    - **Notification Service** consumes event -> Emails user.
    - **Analytics Service** consumes event -> Updates "Interview Count" in DB.
