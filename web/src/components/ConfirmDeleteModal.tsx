type Props = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export default function ConfirmDeleteModal({ open, onClose, onConfirm }: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/30">
      <div className="w-80 space-y-4 rounded-lg bg-white p-6">
        <h2 className="text-lg font-semibold">Delete Claim</h2>
        <p className="text-sm text-gray-500">
          Are you sure you want to delete this claim?
        </p>
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="rounded border px-3 py-1">
            Cancel
          </button>
          <button onClick={onConfirm} className="rounded bg-red-600 px-3 py-1 text-white">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}