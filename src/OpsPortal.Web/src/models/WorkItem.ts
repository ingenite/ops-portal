// string-literal union
export type WorkItemStatus = "Open" | "InProgress" | "Completed";

// match to backend model
export type WorkItem = {
  id: string;
  title: string;
  status: WorkItemStatus;
  createdAtUtc: string;
  updatedAtUtc: string;
  applicationId: string | null;
};

export type CreateWorkItemRequest = {
  title: string;
  applicationId: string | null;
};

export type UpdateWorkItemStatusRequest = {
  status: WorkItemStatus;
};
