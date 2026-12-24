import { useState } from "react";
import type { ApplicationOptionState } from "../models/ApplicationListRow";

type CreateWorkItemFormProps = {
  onCreate: (title: string, applicationId: string | null) => Promise<void>;
  applicationOptionsState: ApplicationOptionState;
};

export function CreateWorkItemForm({
  onCreate,
  applicationOptionsState,
}: CreateWorkItemFormProps) {
  const [title, setTitle] = useState("");
  const [applicationId, setApplicationId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: React.SyntheticEvent) {
    event.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      return;
    }
    let appId: string | null = null;
    if (applicationId) appId = applicationId;

    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      await onCreate(trimmedTitle, appId);
      setTitle("");
      setApplicationId("");
    } catch (error: unknown) {
      setErrorMessage(
        error instanceof Error ? error.message : "An unknown error occurred",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  let defaultOption = { message: "", disabled: true };

  if (applicationOptionsState.status === "loading")
    defaultOption.message = "Loading Applications...";
  else if (applicationOptionsState.status === "error")
    defaultOption.message = "Failed to Load Applications";
  else if (applicationOptionsState.items.length === 0)
    defaultOption.message = "No Applications found";
  else {
    defaultOption.message = "(No linked application)";
    defaultOption.disabled = false;
  }

  return (
    <form className="create-work-item-form" onSubmit={handleSubmit}>
      <div className="create-work-item-fields">
        <label className="title-field">
          <span>New WorkItem Title:</span>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={isSubmitting}
          />
        </label>
        <label className="title-field">
          <span>(Optional) Linked Application:</span>
          <select
            value={applicationId}
            onChange={(e) => setApplicationId(e.target.value)}
            disabled={isSubmitting}
          >
            <option key="none" value="" disabled={defaultOption.disabled}>
              {defaultOption.message}
            </option>
            {applicationOptionsState.status === "loaded"
              ? applicationOptionsState.items.map(
                  ({ name: displayName, id: appId }) => (
                    <option key={appId} value={appId}>
                      {displayName}
                    </option>
                  ),
                )
              : []}
          </select>
        </label>
        <button
          className="primary-button"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Creating..." : "Create"}
        </button>
      </div>

      {errorMessage && <p role="alert">{errorMessage}</p>}
    </form>
  );
}
