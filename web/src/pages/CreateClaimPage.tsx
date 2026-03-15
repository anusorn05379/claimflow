import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { claimApi } from "../api/api";
import toast from "react-hot-toast";

type CreateClaimForm = {
  customerName: string;
  policyNumber: string;
  incidentDate: string;
  claimAmount: string;
  reason: string;
};

const initialForm: CreateClaimForm = {
  customerName: "",
  policyNumber: "",
  incidentDate: "",
  claimAmount: "",
  reason: "",
};

export default function CreateClaimPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState<CreateClaimForm>(initialForm);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !form.customerName ||
      !form.policyNumber ||
      !form.incidentDate ||
      !form.claimAmount ||
      !form.reason
    ) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      setSubmitting(true);

      await claimApi.post("/claims", {
        customerName: form.customerName,
        policyNumber: form.policyNumber,
        incidentDate: form.incidentDate,
        claimAmount: Number(form.claimAmount),
        reason: form.reason,
      });

      toast.success("Claim created successfully");
      navigate("/claims");
    } catch {
      toast.error("Failed to create claim");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Create Claim</h1>
          <p className="text-gray-500">Submit a new insurance claim into the workflow</p>
        </div>
        <button
          onClick={() => navigate("/claims")}
          className="rounded-lg border px-4 py-2 hover:bg-gray-50"
        >
          Back
        </button>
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
              placeholder="John Doe"
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Policy Number</label>
            <input
              name="policyNumber"
              value={form.policyNumber}
              onChange={handleChange}
              placeholder="POL12345"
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
              placeholder="5000"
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
            placeholder="Describe the incident"
            className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate("/claims")}
            className="rounded-lg border px-4 py-2 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {submitting ? "Creating..." : "Create Claim"}
          </button>
        </div>
      </form>
    </div>
  );
}