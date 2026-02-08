# Event Flow Documentation

## RabbitMQ Configuration

- **Exchange**: `application_events` (Type: `topic`)
- **Queues**:
    - `notification_queue`
    - `analytics_queue`

## Bindings

| Queue | Routing Key | Purpose |
|-------|-------------|---------|
| `notification_queue` | `application.status.#` | Receive only status change events (Applied, Interview, etc.) |
| `analytics_queue` | `application.#` | Receive ALL application events for data mining |

## Event Payload Structure

```json
{
  "applicationId": "65e...",
  "status": "Interview",
  "userId": "65e...",
  "jobId": "JOB123",
  "company": "Tech Corp",
  "timestamp": "2024-03-10T12:00:00Z"
}
```

## Workflows

### 1. Application Created
- **Routing Key**: `application.status.applied`
- **Notification Service**: Sends "Application Received" email.
- **Analytics Service**: Increments "Applications Count".

### 2. Status Update (e.g., Shortlisted)
- **Routing Key**: `application.status.shortlisted`
- **Notification Service**: Sends "Good news! You are shortlisted" email.
- **Analytics Service**: Updates funnel metrics.

### 3. Status Update (e.g., Rejected)
- **Routing Key**: `application.status.rejected`
- **Notification Service**: Sends update email.
- **Analytics Service**: Updates rejection stats.
