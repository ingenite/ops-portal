import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { WorkItemsList } from "./WorkItemsList";
import { createWorkItem } from "../test/factories/workItem";
import type { ApplicationsState } from "../models/ApplicationListRow";
import { fakeApplications } from "../test/factories/applicationListRow";

afterEach(() => {
  cleanup();
});

describe("WorkItemsList", () => {
  it("calls onDelete with the work item's id when Delete is clicked", async () => {
    const user = userEvent.setup();
    const applicationsState: ApplicationsState = {
      status: "loaded",
      items: [],
    };
    const workItem = createWorkItem();

    const onDelete = vi.fn().mockResolvedValue(undefined);
    const onStatusChange = vi.fn().mockResolvedValue(undefined);

    render(
      <WorkItemsList
        applicationsState={applicationsState}
        workItems={[workItem]}
        onDelete={onDelete}
        onStatusChange={onStatusChange}
      />,
    );

    await user.click(
      screen.getByRole("button", { name: `Delete ${workItem.title}` }),
    );

    expect(onDelete).toHaveBeenCalledWith(workItem.id);
    expect(onDelete).toHaveBeenCalledTimes(1);
  });

  it("calls onStatusChange with the work item's id and selected status", async () => {
    const user = userEvent.setup();
    const applicationsState: ApplicationsState = {
      status: "loaded",
      items: [],
    };
    const workItem = createWorkItem();

    const onDelete = vi.fn().mockResolvedValue(undefined);
    const onStatusChange = vi.fn().mockResolvedValue(undefined);

    render(
      <WorkItemsList
        applicationsState={applicationsState}
        workItems={[workItem]}
        onDelete={onDelete}
        onStatusChange={onStatusChange}
      />,
    );

    await user.selectOptions(
      screen.getByRole("combobox", { name: `Status for ${workItem.title}` }),
      "Completed",
    );

    expect(onStatusChange).toHaveBeenCalledWith(workItem.id, "Completed");
    expect(onStatusChange).toHaveBeenCalledTimes(1);
  });

  it("loads applications with linked item and shows the name", async () => {
    const applicationsState: ApplicationsState = {
      status: "loaded",
      items: fakeApplications,
    };
    const workItem = createWorkItem();
    const appName = applicationsState.items.find(
      (app) => app.id === workItem.applicationId,
    )?.name;

    render(
      <WorkItemsList
        applicationsState={applicationsState}
        workItems={[workItem]}
        onDelete={async () => {}}
        onStatusChange={async () => {}}
      />,
    );

    const table = await screen.findByRole("table", { name: "Work Items" });

    expect(
      within(table).getByRole("row", {
        name: `${workItem.title} ${appName} ${workItem.status} Delete`,
      }),
    ).toBeTruthy();
  });

  it("shows failure label if linked item fetch failed", async () => {
    const applicationsState: ApplicationsState = {
      status: "error",
    };
    const workItem = createWorkItem();

    render(
      <WorkItemsList
        applicationsState={applicationsState}
        workItems={[workItem]}
        onDelete={async () => {}}
        onStatusChange={async () => {}}
      />,
    );

    const table = await screen.findByRole("table", { name: "Work Items" });

    expect(
      within(table).getByRole("row", {
        name: `${workItem.title} Couldn't get Applications ${workItem.status} Delete`,
      }),
    ).toBeTruthy();
  });

  it("shows No linked Application if item has no link:", async () => {
    const applicationsState: ApplicationsState = {
      status: "loaded",
      items: fakeApplications,
    };
    let workItem = createWorkItem();
    workItem.applicationId = null;

    render(
      <WorkItemsList
        applicationsState={applicationsState}
        workItems={[workItem]}
        onDelete={async () => {}}
        onStatusChange={async () => {}}
      />,
    );

    const table = await screen.findByRole("table", { name: "Work Items" });

    expect(
      within(table).getByRole("row", {
        name: `${workItem.title} No linked Application ${workItem.status} Delete`,
      }),
    ).toBeTruthy();
  });
});
