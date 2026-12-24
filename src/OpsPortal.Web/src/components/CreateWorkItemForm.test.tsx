import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CreateWorkItemForm } from "./CreateWorkItemForm";

afterEach(() => {
  cleanup();
});

const onCreate = vi.fn().mockResolvedValue(undefined);

describe("CreateWorkItemForm", () => {
  it("renders a title input and a Create button", () => {
    render(
      <CreateWorkItemForm
        onCreate={async () => {}}
        applicationOptionsState={{ status: "loading" }}
      />,
    );

    expect(
      screen.getByRole("textbox", { name: "New WorkItem Title:" }),
    ).toBeInstanceOf(HTMLInputElement);

    expect(screen.getByRole("button", { name: "Create" })).toBeInstanceOf(
      HTMLButtonElement,
    );
  });

  it("calls onCreate with a trimmed title on submit", async () => {
    const user = userEvent.setup();

    render(
      <CreateWorkItemForm
        onCreate={onCreate}
        applicationOptionsState={{ status: "loaded", items: [] }}
      />,
    );

    await user.type(
      screen.getByRole("textbox", { name: "New WorkItem Title:" }),
      "  Review API contract  ",
    );
    await user.click(screen.getByRole("button", { name: "Create" }));

    expect(onCreate).toHaveBeenCalledTimes(1);
    expect(onCreate).toHaveBeenCalledWith("Review API contract", null);
  });

  it("does not call onCreate when the submitted title contains only whitespace", async () => {
    const user = userEvent.setup();

    render(
      <CreateWorkItemForm
        onCreate={onCreate}
        applicationOptionsState={{ status: "loading" }}
      />,
    );

    await user.type(
      screen.getByRole("textbox", { name: "New WorkItem Title:" }),
      "  ",
    );
    await user.click(screen.getByRole("button", { name: "Create" }));

    expect(onCreate).not.toHaveBeenCalled();
  });

  it("creates new item with associated application", async () => {
    const user = userEvent.setup();

    render(
      <CreateWorkItemForm
        onCreate={onCreate}
        applicationOptionsState={{
          status: "loaded",
          items: [
            { name: "Test App", id: "A60B43F0-BD7A-40C3-8191-251137DB79D8" },
          ],
        }}
      />,
    );

    await user.type(
      screen.getByRole("textbox", { name: "New WorkItem Title:" }),
      "Item with applicationId",
    );
    await user.selectOptions(
      screen.getByRole("combobox", { name: "(Optional) Linked Application:" }),
      "A60B43F0-BD7A-40C3-8191-251137DB79D8",
    );
    await user.click(screen.getByRole("button", { name: "Create" }));

    expect(onCreate).toHaveBeenCalled();
    expect(onCreate).toHaveBeenCalledWith(
      "Item with applicationId",
      "A60B43F0-BD7A-40C3-8191-251137DB79D8",
    );
  });

  it("creates new item without applicationId", async () => {
    const user = userEvent.setup();

    render(
      <CreateWorkItemForm
        onCreate={onCreate}
        applicationOptionsState={{
          status: "loaded",
          items: [
            { name: "Test App", id: "A60B43F0-BD7A-40C3-8191-251137DB79D8" },
          ],
        }}
      />,
    );

    await user.type(
      screen.getByRole("textbox", { name: "New WorkItem Title:" }),
      "No applicationId",
    );
    await user.selectOptions(
      screen.getByRole("combobox", { name: "(Optional) Linked Application:" }),
      "",
    );
    await user.click(screen.getByRole("button", { name: "Create" }));

    expect(onCreate).toHaveBeenCalled();
    expect(onCreate).toHaveBeenCalledWith("No applicationId", null);
  });
});
