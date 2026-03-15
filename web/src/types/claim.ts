export interface Claim {
  id: string;
  claimNumber: string;
  policyNumber: string;
  customerName: string;
  incidentDate: string;
  claimAmount: number | string;
  reason: string;
  status: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ClaimListResponse {
  data: Claim[];
  meta: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}