import { useState } from "react";

type CreateWorkItemFormProps = {
  onCreate: (title: string, applicationId: string | null) => Promise<void>;
  applicationOptions: ApplicationOption[];
};

type ApplicationOption = {
  name: string;
  id: string;
};

export function CreateWorkItemForm({
  onCreate,
  applicationOptions,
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
          <span>Linked Application:</span>
          <select
            role="combobox"
            value={applicationId}
            onChange={(e) => setApplicationId(e.target.value)}
            disabled={isSubmitting}
          >
            <option key="none" value="">
              No Application
            </option>
            {applicationOptions.map(({ name: displayName, id: appId }) => (
              <option key={appId} value={appId}>
                {displayName}
              </option>
            ))}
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
