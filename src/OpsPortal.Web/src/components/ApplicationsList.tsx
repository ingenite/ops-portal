import type { ApplicationListRow } from "../models/ApplicationListRow";

type ApplicationsListProps = {
  items: ApplicationListRow[];
};

export function ApplicationsList({ items }: ApplicationsListProps) {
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
          {items.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.key}</td>
              <td>{item.deploymentMethod ?? "Unspecified"}</td>
              <td>{item.status ?? "Unspecified"}</td>
              <td>{new Date(item.lastSyncedAtUtc).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
