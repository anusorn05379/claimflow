import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { claimApi } from "../api/api";
import toast from "react-hot-toast";
import type { Claim } from "../types/claim";

type EditClaimForm = {
  customerName: string;
  policyNumber: string;
  incidentDate: string;
  claimAmount: string;
  reason: string;
};

export default function EditClaimPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState<EditClaimForm>({
    customerName: "",
    policyNumber: "",
    incidentDate: "",
    claimAmount: "",
    reason: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["claim", id],
    queryFn: async () => {
      const res = await claimApi.get<Claim>(`/claims/${id}`);
      return res.data;
    },
    enabled: !!id,
  });

  useEffect(() => {
    if (data) {
      setForm({
        customerName: data.customerName ?? "",
        policyNumber: data.policyNumber ?? "",
        incidentDate: data.incidentDate
          ? new Date(data.incidentDate).toISOString().split("T")[0]
          : "",
        claimAmount: String(data.claimAmount ?? ""),
        reason: data.reason ?? "",
      });
    }
  }, [data]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!id) {
      toast.error("Missing claim id");
      return;
    }

    try {
      setSubmitting(true);

      await claimApi.patch(`/claims/${id}`, {
        customerName: form.customerName,
        policyNumber: form.policyNumber,
        incidentDate: form.incidentDate,
        claimAmount: Number(form.claimAmount),
        reason: form.reason,
      });

      toast.success("Claim updated successfully");
      navigate(`/claims/${id}`);
    } catch {
      toast.error("Failed to update claim");
    } finally {
      setSubmitting(false);
    }
  };

  if (isLoading) {
    return <div className="mx-auto max-w-4xl p-6">Loading claim...</div>;
  }

  if (isError || !data) {
    return <div className="mx-auto max-w-4xl p-6 text-red-600">Failed to load claim</div>;
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Edit Claim</h1>
          <p className="text-gray-500">Update claim information before further processing</p>
        </div>
        <button
          onClick={() => navigate(`/claims/${id}`)}
          className="rounded-lg border px-4 py-2 hover:bg-gray-50"
        >
          Back
        </button>
      </div>

      <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-gray-200">
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <div className="text-sm text-gray-500">Claim Number</div>
            <div className="font-semibold">{data.claimNumber}</div>
          </div>
          <div>
            <div className="text-sm text-gray-500">Current Status</div>
            <div className="font-semibold">{data.status}</div>
          </div>
          <div>
            <div className="text-sm text-gray-500">Claim ID</div>
            <div className="truncate text-sm text-gray-700">{data.id}</div>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Customer Name</label>
            <input
              name="customerName"
              value={form.customerName}
              onChange={handleChange}
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Policy Number</label>
            <input
              name="policyNumber"
              value={form.policyNumber}
              onChange={handleChange}
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Incident Date</label>
            <input
              type="date"
              name="incidentDate"
              value={form.incidentDate}
              onChange={handleChange}
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Claim Amount</label>
            <input
              type="number"
              name="claimAmount"
              value={form.claimAmount}
              onChange={handleChange}
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Reason</label>
          <textarea
            name="reason"
            value={form.reason}
            onChange={handleChange}
            rows={5}
            className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate(`/claims/${id}`)}
            className="rounded-lg border px-4 py-2 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="rounded-lg bg-yellow-600 px-4 py-2 text-white hover:bg-yellow-700 disabled:opacity-50"
          >
            {submitting ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}