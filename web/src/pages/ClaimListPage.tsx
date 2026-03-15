import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { claimApi } from "../api/api";
import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal";
import type { ClaimListResponse } from "../types/claim";

const PAGE_SIZE = 5;

export default function ClaimListPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    params.set("page", String(page));
    params.set("pageSize", String(PAGE_SIZE));
    if (status) params.set("status", status);
    if (search.trim()) params.set("policyNumber", search.trim());
    return params.toString();
  }, [page, status, search]);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["claims", page, status, search],
    queryFn: async () => {
      const res = await claimApi.get<ClaimListResponse>(`/claims?${queryString}`);
      return res.data;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await claimApi.delete(`/claims/${id}`);
    },
    onSuccess: () => {
      toast.success("Claim deleted");
      queryClient.invalidateQueries({ queryKey: ["claims"] });
    },
    onError: () => {
      toast.error("Delete failed");
    },
  });

  if (isLoading) return <div className="mx-auto max-w-7xl p-6">Loading...</div>;
  if (isError || !data) {
    return <div className="mx-auto max-w-7xl p-6 text-red-600">Failed to load claims</div>;
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Claims</h1>
          <p className="text-gray-500">Manage and review insurance claims</p>
        </div>
        <button
          onClick={() => navigate("/claims/new")}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Create Claim
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-gray-200">
          <div className="text-sm text-gray-500">Total Claims</div>
          <div className="mt-2 text-2xl font-bold">{data.meta.total}</div>
        </div>
        <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-gray-200">
          <div className="text-sm text-gray-500">Current Page</div>
          <div className="mt-2 text-2xl font-bold">{data.meta.page}</div>
        </div>
        <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-gray-200">
          <div className="text-sm text-gray-500">Page Size</div>
          <div className="mt-2 text-2xl font-bold">{data.meta.pageSize}</div>
        </div>
        <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-gray-200">
          <div className="text-sm text-gray-500">Total Pages</div>
          <div className="mt-2 text-2xl font-bold">{data.meta.totalPages}</div>
        </div>
      </div>

      <div className="rounded-xl bg-white shadow-sm ring-1 ring-gray-200">
        <div className="border-b p-4">
          <div className="grid gap-3 md:grid-cols-3">
            <input
              value={search}
              onChange={(e) => {
                setPage(1);
                setSearch(e.target.value);
              }}
              placeholder="Search by policy number"
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-500"
            />
            <select
              value={status}
              onChange={(e) => {
                setPage(1);
                setStatus(e.target.value);
              }}
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-500"
            >
              <option value="">All Status</option>
              <option value="SUBMITTED">SUBMITTED</option>
              <option value="UNDER_REVIEW">UNDER_REVIEW</option>
              <option value="APPROVED">APPROVED</option>
              <option value="REJECTED">REJECTED</option>
              <option value="PAID">PAID</option>
            </select>
            <button
              onClick={() => {
                setPage(1);
                setSearch("");
                setStatus("");
              }}
              className="rounded-lg border px-3 py-2 hover:bg-gray-50"
            >
              Reset Filters
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="p-4 text-left">Claim</th>
                <th className="p-4 text-left">Customer</th>
                <th className="p-4 text-left">Policy</th>
                <th className="p-4 text-left">Amount</th>
                <th className="p-4 text-left">Status</th>
                <th className="p-4 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.data.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-gray-500">
                    No claims found
                  </td>
                </tr>
              )}

              {data.data.map((c) => (
                <tr key={c.id} className="border-t hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-900">{c.claimNumber}</td>
                  <td className="p-4">{c.customerName}</td>
                  <td className="p-4">{c.policyNumber}</td>
                  <td className="p-4">${c.claimAmount}</td>
                  <td className="p-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        c.status === "APPROVED"
                          ? "bg-green-100 text-green-700"
                          : c.status === "REJECTED"
                          ? "bg-red-100 text-red-700"
                          : c.status === "UNDER_REVIEW"
                          ? "bg-yellow-100 text-yellow-700"
                          : c.status === "PAID"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => navigate(`/claims/${c.id}`)}
                        className="rounded bg-blue-100 px-3 py-1 text-sm text-blue-700 hover:bg-blue-200"
                      >
                        View
                      </button>
                      <button
                        onClick={() => navigate(`/claims/edit/${c.id}`)}
                        className="rounded bg-yellow-100 px-3 py-1 text-sm text-yellow-700 hover:bg-yellow-200"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => setDeleteId(c.id)}
                        className="rounded bg-red-100 px-3 py-1 text-sm text-red-700 hover:bg-red-200"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t p-4">
          <div className="text-sm text-gray-500">
            Page {data.meta.page} of {Math.max(data.meta.totalPages, 1)}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
              className="rounded-lg border px-3 py-2 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Previous
            </button>
            <button
              onClick={() => setPage((p) => Math.min(data.meta.totalPages || 1, p + 1))}
              disabled={page >= data.meta.totalPages}
              className="rounded-lg border px-3 py-2 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      <ConfirmDeleteModal
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) {
            deleteMutation.mutate(deleteId);
            setDeleteId(null);
          }
        }}
      />
    </div>
  );
}