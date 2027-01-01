import { useEffect, useState, type ReactNode } from "react";
import { getApplications } from "../api/applicationsApi";
import type { ApplicationListRow } from "../models/ApplicationListRow";

type ApplicationsListProps = {
  items: ApplicationListRow[];
};

type ApplicationsListState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "loaded"; items: ApplicationListRow[] };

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

export function ApplicationsListView() {
  const [applicationsListState, setApplicationsListState] =
    useState<ApplicationsListState>({
      status: "loading",
    });

  useEffect(() => {
    let ignore = false;

    async function loadApplicationListView() {
      try {
        const items = await getApplications();
        if (!ignore) setApplicationsListState({ status: "loaded", items });
      } catch (error: unknown) {
        if (!ignore) {
          setApplicationsListState({
            status: "error",
            message: error instanceof Error ? error.message : "Unknown error",
          });
        }
      }
    }

    void loadApplicationListView();

    return () => {
      ignore = true;
    };
  }, []);

  let content: ReactNode;
  if (applicationsListState.status === "loading")
    content = <p role="status">Loading Applications</p>;
  else if (applicationsListState.status === "error")
    content = <p role="alert">{applicationsListState.message}</p>;
  else if (applicationsListState.items.length === 0)
    content = <p>No Applications to display.</p>;
  else content = <ApplicationsList items={applicationsListState.items} />;

  return (
    <section>
      <h2>Applications List</h2>
      {content}
    </section>
  );
}
