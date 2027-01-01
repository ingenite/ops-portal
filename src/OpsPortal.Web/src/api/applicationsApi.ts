import keycloak from "../auth/keycloak";
import type { ApplicationListRow } from "../models/ApplicationListRow";

export async function getApplications(): Promise<ApplicationListRow[]> {
  await keycloak.updateToken();

  const response = await fetch("/api/applications", {
    method: "GET",
    headers: {
      authorization: `Bearer ${keycloak.token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }

  const apiApplications: ApplicationListRow[] = await response.json();
  return apiApplications;
}
