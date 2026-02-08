# Job Application Tracking & Analytics Platform

A production-grade microservices system for tracking job applications and analyzing stats, built with MERN stack, Python, and RabbitMQ.

## Architecture

The system is composed of the following microservices:

1.  **API Gateway (Node.js)**: Single entry point, proxies requests to internal services.
2.  **Auth Service (Node.js)**: Handles user registration and JWT authentication.
3.  **Application Service (Node.js)**: detailed CRUD for job applications. Publishes status change events to RabbitMQ.
4.  **Notification Service (Node.js)**: Consumes events and sends notifications (mocked).
5.  **Analytics Service (Python)**: Consumes events and aggregates statistics in MongoDB.
6.  **Frontend (React + Vite)**: User interface for managing applications and viewing analytics.

## Prerequisites

- Docker and Docker Compose
- Node.js (for local development)

## How to Run

1.  **Start all services**:
    ```bash
    cd docker
    docker compose up --build
    ```

2.  **Access the Frontend**:
    Open [http://localhost:3000](http://localhost:3000)

3.  **API Gateway**:
    accessible at [http://localhost:5000](http://localhost:5000)

## Service Ports

| Service             | Port |
|---------------------|------|
| Frontend            | 3000 |
| API Gateway         | 5000 |
| Auth Service        | 5001 |
| Application Service | 5002 |
| Analytics Service   | 5004 |
| RabbitMQ Mgmt       | 15672|
| MongoDB             | 27017|

## Folder Structure

- `api-gateway/`: Entry point
- `services/`: Backend microservices
- `frontend/`: React application
- `docker/`: Docker Compose configuration
- `rabbitmq/`: RabbitMQ definitions
- `docs/`: Detailed documentation

## Scalability

- **Horizontal Scaling**: Each service is containerized and stateless (except DBs), allowing multiple instances to run behind a load balancer (e.g., Nginx or Kubernetes Ingress).
- **Async Processing**: Heavy tasks (notifications, analytics) are offloaded to RabbitMQ, preventing the API from blocking.
- **Microservices**: Services can be scaled independently based on load (e.g., scale Application Service during high traffic).

## Development

To run services locally without Docker:
1.  Ensure MongoDB and RabbitMQ are running.
2.  Navigate to each service folder and run `npm install` then `npm run dev` (or `python main.py` for analytics).
3.  Set environment variables as needed (see `.env.example` in each service - *Note: for this demo, defaults are set in code or docker-compose*).
