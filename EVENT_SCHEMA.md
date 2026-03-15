# ClaimFlow Event Schema

This document defines the RabbitMQ event contract used across ClaimFlow services.

---

# Exchange

Name:
claim.events

Type:
topic

---

# Routing Keys

- claim.created
- claim.updated
- claim.status.updated
- claim.deleted

---

# Event Payload Shape

All claim events currently publish a full snapshot of the claim at the time the event is emitted.

```json
{
  "id": "uuid",
  "claimNumber": "CLM-20260315-AB12CD",
  "policyNumber": "POL-10001",
  "customerName": "Jane Doe",
  "incidentDate": "2026-03-10T00:00:00.000Z",
  "claimAmount": "2500.00",
  "reason": "Vehicle accident",
  "status": "SUBMITTED",
  "createdAt": "2026-03-15T08:10:00.000Z",
  "updatedAt": "2026-03-15T08:10:00.000Z"
}
```

Notes:

- `claimAmount` may be serialized as a string because it originates from Prisma `Decimal`.
- `status` changes depending on the claim lifecycle state.
- `claim.deleted` publishes the last persisted snapshot before deletion.

---

# Event Semantics

## claim.created

Published when a new claim is created in `claim-service`.

Consumer usage:

- `audit-service` stores the event as an audit log
- `notification-service` creates a "New claim created" notification

## claim.updated

Published when claim details are edited.

Typical changed fields:

- `policyNumber`
- `customerName`
- `incidentDate`
- `claimAmount`
- `reason`

## claim.status.updated

Published when only the claim status changes.

Typical status values:

- `SUBMITTED`
- `UNDER_REVIEW`
- `APPROVED`
- `REJECTED`
- `PAID`

## claim.deleted

Published after the claim is removed from the claim database.

Consumers should treat this event as informational history, not as a command to recreate or restore data.

---

# Queue Bindings

## audit-service

Queue:
claim.audit

Bindings:

- claim.created
- claim.updated
- claim.status.updated
- claim.deleted

## notification-service

Queue:
claim.notifications

Bindings:

- claim.created
- claim.updated
- claim.status.updated
- claim.deleted

## workflow-service

Queue:
claim.workflow

Bindings:

- claim.created

Behavior:

- consumes newly created claims
- evaluates the workflow rule based on `claimAmount`
- calls `claim-service` to update status
- relies on `claim-service` to emit `claim.status.updated`

---

# Current Contract Source

The current payload contract is derived from the object published by `claim-service` in:

- `createClaim`
- `updateClaim`
- `updateClaimStatus`
- `deleteClaim`
