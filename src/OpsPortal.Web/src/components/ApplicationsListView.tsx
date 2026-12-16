import { useEffect, useState } from "react";
import type { ApplicationListRow } from "../models/ApplicationListRow";
import { getApplications } from "../api/applicationsApi";
import { ApplicationsList } from "./ApplicationsList";

export function ApplicationsListView() {
  const [rows, setRows] = useState<ApplicationListRow[]>([]);
  // const [isLoading, setIsLoading] = useState(true);
  // const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadApplicationListView() {
      const apiApplicationsList = await getApplications();

      if (!ignore) {
        setRows(apiApplicationsList);
      }
    }

    void loadApplicationListView();

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <>
      <section>
        <h2>Applications List</h2>
        <ApplicationsList rows={rows} />
      </section>
    </>
  );
}
