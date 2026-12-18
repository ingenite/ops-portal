import { useEffect, useState, type ReactNode } from "react";
import type { ApplicationListRow } from "../models/ApplicationListRow";
import { getApplications } from "../api/applicationsApi";
import { ApplicationsList } from "./ApplicationsList";

type ApplicationListState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "loaded"; items: ApplicationListRow[] };

export function ApplicationsListView() {
  const [state, setState] = useState<ApplicationListState>({
    status: "loading",
  });

  useEffect(() => {
    let ignore = false;

    async function loadApplicationListView() {
      try {
        const items = await getApplications();
        if (!ignore) setState({ status: "loaded", items });
      } catch (error: unknown) {
        if (!ignore) {
          setState({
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
  if (state.status === "loading")
    content = <p role="status">Loading Applications</p>;
  else if (state.status === "error")
    content = <p role="alert">{state.message}</p>;
  else if (state.items.length === 0)
    content = <p>No Applications to display.</p>;
  else content = <ApplicationsList rows={state.items} />;

  return (
    <section>
      <h2>Applications List</h2>
      {content}
    </section>
  );
}
