export type ApplicationListRow = {
  externalId: string;
  key: string;
  name: string;
  deploymentMethod: string | null;
  status: string | null;
  lastSyncedAtUtc: string;
  id: string;
};

export type ApplicationOption = Pick<ApplicationListRow, "name" | "id">;

export type ApplicationOptionState =
  | { status: "loading" }
  | { status: "error" }
  | { status: "loaded"; items: ApplicationOption[] };
