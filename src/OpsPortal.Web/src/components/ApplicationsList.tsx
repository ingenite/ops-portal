import type { ApplicationListRow } from "../models/ApplicationListRow";

type ApplicationsListProps = {
  rows: ApplicationListRow[];
};

export function ApplicationsList({ rows }: ApplicationsListProps) {
  return (
    <div className="table-container">
      <table className="data-table">
        <caption>Applications List</caption>

        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Key</th>
            <th scope="col">Deployment Method</th>
            <th scope="col">Status</th>
            <th scope="col">Last Synced</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>{row.name}</td>
              <td>{row.key}</td>
              <td>{row.deploymentMethod ?? "Unspecified"}</td>
              <td>{row.status ?? "Unspecified"}</td>
              <td>{new Date(row.lastSyncedAtUtc).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
