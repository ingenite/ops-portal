import type { ApplicationListRow } from "../../models/ApplicationListRow";

export const fakeApplications: ApplicationListRow[] = [
  {
    externalId: "extTestId1",
    key: "TST-1",
    name: "Amplify",
    deploymentMethod: "Cloud",
    status: "Production",
    lastSyncedAtUtc: "2026-12-14T21:05:00+00:00",
    id: "testId1",
  },
  {
    externalId: "extTestId2",
    key: "TST-2",
    name: "Apache-Spark",
    deploymentMethod: "Hybrid",
    status: "Test",
    lastSyncedAtUtc: "2026-12-14T21:05:00+00:00",
    id: "testId2",
  },
  {
    externalId: "extTestId3",
    key: "TST-3",
    name: "Apache-Tomcat",
    deploymentMethod: null,
    status: null,
    lastSyncedAtUtc: "2026-12-14T21:05:00+00:00",
    id: "testId3",
  },
];
