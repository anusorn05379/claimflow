export interface NotificationLog {
  id: string;
  eventType: string;
  title: string;
  message: string;
  claimId: string | null;
  claimNumber: string | null;
  status: string | null;
  isRead: boolean;
  sentAt: string;
}

export interface NotificationListResponse {
  data: NotificationLog[];
  meta: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}
