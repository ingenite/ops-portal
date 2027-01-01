import { useEffect, useState, type ReactNode } from "react";
import type { ApplicationListRow } from "../models/ApplicationListRow";
import { getApplications } from "../api/applicationsApi";
import { ApplicationsList } from "./ApplicationsList";

type ApplicationsListState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "loaded"; items: ApplicationListRow[] };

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
