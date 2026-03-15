# ClaimFlow Architecture

This project follows an Event Driven Microservices Architecture.

The system is composed of independent services communicating through RabbitMQ.

---

# System Architecture

React Dashboard
        │
        │ REST API
        ▼
claim-service
        │
        │ publish events
        ▼
RabbitMQ Exchange (claim.events)
        │
 ┌────────┬───────────────┐
 ▼        ▼               ▼
audit-service notification-service workflow-service

---

# Microservices

## claim-service

Purpose:
Handles claim business logic.

Database:
claimflow_claims

Table:
claims

Fields:

id  
claimNumber  
policyNumber  
customerName  
incidentDate  
claimAmount  
reason  
status  
createdAt  
updatedAt  

---

## audit-service

Purpose:
Stores event history for traceability.

Database:
claimflow_audit

Table:
audit_logs

Fields:

id  
eventType  
claimId  
claimNumber  
status  
payload  
createdAt  

---

## notification-service

Purpose:
Stores notification events.

Database:
claimflow_notifications

Table:
notification_logs

Fields:

id  
eventType  
title  
message  
claimId  
claimNumber  
status  
isRead  
sentAt  

---

## workflow-service

Purpose:
Applies automated claim routing rules after claim creation.

Database:
none

Input:
`claim.created`

Action:
calls `claim-service` `PATCH /api/claims/:id/status`

Rule:

if claimAmount > 5000  
status = UNDER_REVIEW  

else  
status = APPROVED  

---

# RabbitMQ Setup

Exchange:

claim.events

Type:

topic

Queues:

claim.audit  
claim.notifications  
claim.workflow  

---

# Routing Keys

claim.created  
claim.updated  
claim.deleted  
claim.status.updated  

---

# Example Event Flow

User creates claim

React UI  
↓  
POST /claims  
↓  
claim-service  
↓  
save database  
↓  
publish event  
↓  
RabbitMQ  
↓  
Consumers process event  

audit-service  
notification-service
workflow-service

workflow-service  
↓  
PATCH /api/claims/:id/status  
↓  
claim-service  
↓  
publish claim.status.updated

---

# System Diagram

React  
  │
API Gateway  
  │
 ├ claim-service  
 ├ audit-service  
 ├ notification-service  
 └ workflow-service  

All services communicate through RabbitMQ events.
