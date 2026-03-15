import { useParams, useNavigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { auditApi, claimApi } from "../api/api";
import AuditTimeline from "../components/AuditTimeline";
import toast from "react-hot-toast";
import type { Claim } from "../types/claim";
import type { AuditListResponse } from "../types/audit";

export default function ClaimDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const claimQuery = useQuery({
    queryKey: ["claim", id],
    queryFn: async () => {
      const res = await claimApi.get<Claim>(`/claims/${id}`);
      return res.data;
    },
    enabled: !!id,
  });

  const auditQuery = useQuery({
    queryKey: ["audit", id],
    queryFn: async () => {
      const res = await auditApi.get<AuditListResponse>(`/audit-logs?claimId=${id}`);
      return res.data;
    },
    enabled: !!id,
  });

  const statusMutation = useMutation({
    mutationFn: async (status: string) => {
      await claimApi.patch(`/claims/${id}/status`, { status });
    },
    onSuccess: () => {
      toast.success("Status updated");
      queryClient.invalidateQueries({ queryKey: ["claim", id] });
      queryClient.invalidateQueries({ queryKey: ["audit", id] });
      queryClient.invalidateQueries({ queryKey: ["claims"] });
    },
    onError: () => {
      toast.error("Failed to update status");
    },
  });

  if (claimQuery.isLoading) {
    return <div className="mx-auto max-w-5xl p-6">Loading claim detail...</div>;
  }

  if (!claimQuery.data) {
    return <div className="mx-auto max-w-5xl p-6 text-red-600">Claim not found</div>;
  }

  const claim = claimQuery.data;
  const logs = auditQuery.data?.data ?? [];

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Claim Detail</h1>
          <p className="text-gray-500">Detailed claim information and event timeline</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => navigate("/claims")}
            className="rounded-lg border px-4 py-2 hover:bg-gray-50"
          >
            Back
          </button>
          <button
            onClick={() => navigate(`/claims/edit/${claim.id}`)}
            className="rounded-lg bg-yellow-600 px-4 py-2 text-white hover:bg-yellow-700"
          >
            Edit
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-sm text-gray-500">Claim Number</p>
            <p className="font-semibold text-gray-900">{claim.claimNumber}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Status</p>
            <p className="font-semibold text-gray-900">{claim.status}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Customer</p>
            <p>{claim.customerName}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Policy</p>
            <p>{claim.policyNumber}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Incident Date</p>
            <p>{new Date(claim.incidentDate).toLocaleDateString()}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Amount</p>
            <p>{claim.claimAmount}</p>
          </div>
        </div>

        <div className="mt-6">
          <p className="text-sm text-gray-500">Reason</p>
          <p>{claim.reason}</p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <button
            onClick={() => statusMutation.mutate("APPROVED")}
            className="rounded bg-green-600 px-3 py-2 text-white hover:bg-green-700"
          >
            Approve
          </button>
          <button
            onClick={() => statusMutation.mutate("REJECTED")}
            className="rounded bg-red-600 px-3 py-2 text-white hover:bg-red-700"
          >
            Reject
          </button>
          <button
            onClick={() => statusMutation.mutate("UNDER_REVIEW")}
            className="rounded bg-yellow-600 px-3 py-2 text-white hover:bg-yellow-700"
          >
            Review
          </button>
          <button
            onClick={() => statusMutation.mutate("PAID")}
            className="rounded bg-blue-600 px-3 py-2 text-white hover:bg-blue-700"
          >
            Mark Paid
          </button>
        </div>
      </div>

      <AuditTimeline logs={logs} />
    </div>
  );
}