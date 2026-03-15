import type { AuditLog } from "../types/audit";

type Props = {
  logs: AuditLog[];
};

export default function AuditTimeline({ logs }: Props) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
      <h2 className="mb-4 text-xl font-semibold">Audit Timeline</h2>

      {logs.length === 0 ? (
        <div className="text-sm text-gray-500">No audit logs found.</div>
      ) : (
        <div className="space-y-4">
          {logs.map((log) => (
            <div key={log.id} className="border-l-4 border-blue-500 pl-4">
              <div className="font-semibold">{log.eventType}</div>
              <div className="text-sm text-gray-500">Status: {log.status}</div>
              <div className="text-xs text-gray-400">
                {new Date(log.processedAt).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}