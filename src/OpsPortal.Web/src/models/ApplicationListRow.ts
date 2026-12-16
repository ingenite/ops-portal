export type ApplicationListRow = {
  externalId: string;
  key: string;
  name: string;
  deploymentMethod: string | null;
  status: string | null;
  lastSyncedAtUtc: string;
  id: string;
};
