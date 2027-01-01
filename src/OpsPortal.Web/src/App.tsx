import { useEffect, useState } from "react";
import { getApplications } from "./api/applicationsApi";
import {
  createWorkItem,
  deleteWorkItem,
  getWorkItems,
  updateWorkItem,
} from "./api/workItemsApi";
import keycloak from "./auth/keycloak";
import { ApplicationsListView } from "./components/ApplicationsListView";
import { CreateWorkItemForm } from "./components/CreateWorkItemForm";
import { WorkItemsByStatusReportView } from "./components/WorkItemsByStatusReportView";
import { WorkItemsList } from "./components/WorkItemsList";
import type { ApplicationsState } from "./models/ApplicationListRow";
import type { WorkItem, WorkItemStatus } from "./models/WorkItem";

function App() {
  const [workItems, setWorkItems] = useState<WorkItem[]>([]);
  const [applicationsState, setApplicationsState] = useState<ApplicationsState>(
    {
      status: "loading",
    },
  );
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<
    "workItems" | "reporting" | "applications"
  >("workItems");
  const [signOutError, setSignOutError] = useState<string | null>(null);

  const username = keycloak.tokenParsed?.preferred_username ?? "Unknown user";

  useEffect(() => {
    let ignore = false;

    async function loadWorkItems() {
      try {
        const apiWorkItems = await getWorkItems();

        if (!ignore) {
          setWorkItems(apiWorkItems);
        }
      } catch (error: unknown) {
        if (!ignore) {
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "An unknown error occurred",
          );
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    async function loadApplicationsList() {
      try {
        const applicationsList = await getApplications();
        if (!ignore)
          setApplicationsState({ status: "loaded", items: applicationsList });
      } catch {
        if (!ignore) {
          setApplicationsState({ status: "error" });
        }
      }
    }

    void loadWorkItems();
    void loadApplicationsList();

    return () => {
      ignore = true;
    };
  }, []);

  async function handleCreateWorkItem(
    title: string,
    applicationId: string | null,
  ) {
    const createdWorkItem = await createWorkItem({ title, applicationId });

    setWorkItems((currentWorkItems) => [createdWorkItem, ...currentWorkItems]);
  }

  async function handleDeleteWorkItem(id: string) {
    await deleteWorkItem(id);

    setWorkItems((currentWorkItems) =>
      currentWorkItems.filter((workItem) => workItem.id !== id),
    );
  }

  async function handleStatusChange(id: string, status: WorkItemStatus) {
    const updatedWorkItem = await updateWorkItem(id, { status });

    setWorkItems((currentWorkItems) =>
      currentWorkItems.map((workItem) =>
        workItem.id === updatedWorkItem.id ? updatedWorkItem : workItem,
      ),
    );
  }

  async function handleSignOut() {
    setSignOutError(null);

    try {
      await keycloak.logout({
        redirectUri: window.location.origin,
      });
    } catch {
      setSignOutError("Unable to sign out. Please try again.");
    }
  }

  return (
    <main>
      <header className="app-header">
        <div className="app-header-row">
          <h1>OpsPortal</h1>

          <div className="account-controls">
            <span>Signed in as {username}</span>

            <button type="button" onClick={handleSignOut}>
              Sign out
            </button>
          </div>
        </div>

        {signOutError && <p role="alert">{signOutError}</p>}

        <nav className="main-nav" aria-label="Main">
          <button
            type="button"
            onClick={() => setActiveView("workItems")}
            aria-pressed={activeView === "workItems"}
          >
            Work Items
          </button>

          <button
            type="button"
            onClick={() => setActiveView("reporting")}
            aria-pressed={activeView === "reporting"}
          >
            Reporting
          </button>
          <button
            type="button"
            onClick={() => setActiveView("applications")}
            aria-pressed={activeView === "applications"}
          >
            Applications
          </button>
        </nav>
      </header>
      {activeView === "workItems" ? (
        <>
          <h2>Work Items</h2>

          {isLoading ? (
            <p>Loading work items...</p>
          ) : errorMessage ? (
            <p role="alert">{errorMessage}</p>
          ) : (
            <>
              <section className="create-work-item">
                <h3>Create New Work Item</h3>
                <CreateWorkItemForm
                  onCreate={handleCreateWorkItem}
                  applicationsState={applicationsState}
                />
              </section>

              {workItems.length === 0 ? (
                <p>No work items found.</p>
              ) : (
                <WorkItemsList
                  applicationsState={applicationsState}
                  workItems={workItems}
                  onDelete={handleDeleteWorkItem}
                  onStatusChange={handleStatusChange}
                />
              )}
            </>
          )}
        </>
      ) : activeView === "reporting" ? (
        <WorkItemsByStatusReportView />
      ) : (
        <ApplicationsListView />
      )}
    </main>
  );
}
export default App;
