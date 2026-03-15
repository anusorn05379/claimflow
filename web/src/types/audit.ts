export interface AuditLog {
  id: string;
  eventType: string;
  routingKey: string;
  claimId: string;
  claimNumber: string;
  status: string;
  payload: string;
  processedAt: string;
}

export interface AuditListResponse {
  data: AuditLog[];
  meta: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}