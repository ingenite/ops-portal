import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { fakeApplications } from "../test/factories/applicationListRow";
import { ApplicationsListView } from "./ApplicationsListView";
import { getApplications } from "../api/applicationsApi";

afterEach(() => {
  cleanup();
});

vi.mock("../api/applicationsApi", () => ({
  getApplications: vi.fn(),
}));

describe("ApplicationsListView", () => {
  it("loads and displays application results, handles nullable properties", async () => {
    vi.mocked(getApplications).mockResolvedValue(fakeApplications);
    const lastSynced = new Date("2026-12-14T21:05:00+00:00").toLocaleString();
    render(<ApplicationsListView />);

    expect(screen.getByRole("status").textContent).toBe("Loading Applications");

    const table = await screen.findByRole("table", {
      name: "Applications List",
    });

    expect(
      within(table).getByRole("row", {
        name: `Amplify TST-1 Cloud Production ${lastSynced}`,
      }),
    ).toBeTruthy();
    expect(
      within(table).getByRole("row", {
        name: `Apache-Spark TST-2 Hybrid Test ${lastSynced}`,
      }),
    ).toBeTruthy();
    expect(
      within(table).getByRole("row", {
        name: `Apache-Tomcat TST-3 Unspecified Unspecified ${lastSynced}`,
      }),
    ).toBeTruthy();

    expect(screen.queryByRole("status")).toBeNull();
  });

  it("shows error message when getApplications throws", async () => {
    vi.mocked(getApplications).mockRejectedValue(new Error("http error"));

    render(<ApplicationsListView />);
    const errMessage = await screen.findByRole("alert");

    expect(errMessage.textContent).toBe("http error");
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("displays no applications message when passed an empty collection", async () => {
    vi.mocked(getApplications).mockResolvedValue([]);

    render(<ApplicationsListView />);

    await screen.findByText("No Applications to display.");
    expect(screen.queryByRole("status")).toBeNull();
  });
});
