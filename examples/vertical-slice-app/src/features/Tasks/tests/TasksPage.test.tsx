import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { TasksPage } from "../components/TasksPage";
import { createTask, deleteTask, listTasks, updateTask } from "../data/model";

vi.mock("../data/model", () => ({
  createTask: vi.fn(),
  deleteTask: vi.fn(),
  listTasks: vi.fn(),
  updateTask: vi.fn(),
}));

const task_fixture = {
  task_id: "task-1",
  task_name: "Prepare release notes",
  is_complete: false,
};

describe("TasksPage", () => {
  beforeEach(() => {
    vi.mocked(listTasks).mockResolvedValue([task_fixture]);
    vi.mocked(createTask).mockResolvedValue(task_fixture);
    vi.mocked(updateTask).mockResolvedValue(task_fixture);
    vi.mocked(deleteTask).mockResolvedValue(undefined);
  });

  it("renders the loaded resource structure", async () => {
    render(
      <MemoryRouter>
        <TasksPage />
      </MemoryRouter>,
    );

    await screen.findByTestId("task-row");

    expect(screen.getByTestId("task-list")).toHaveAttribute("data-state", "loaded");
  });

  it("creates a task from the feature form", async () => {
    const user = userEvent.setup();
    vi.mocked(listTasks).mockResolvedValueOnce([]);
    render(
      <MemoryRouter>
        <TasksPage />
      </MemoryRouter>,
    );

    await user.type(screen.getByTestId("task-name-input"), "Review the release");
    await user.click(screen.getByTestId("task-create-button"));

    await waitFor(() => {
      expect(createTask).toHaveBeenCalledWith("Review the release");
    });
  });

  it("updates the selected task through the model entry point", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <TasksPage />
      </MemoryRouter>,
    );

    const task_row = await screen.findByTestId("task-row");
    await user.click(within(task_row).getByTestId("task-toggle"));

    await waitFor(() => {
      expect(updateTask).toHaveBeenCalledWith("task-1", { is_complete: true });
    });
  });

  it("deletes the selected task through the model entry point", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <TasksPage />
      </MemoryRouter>,
    );

    const task_row = await screen.findByTestId("task-row");
    await user.click(within(task_row).getByTestId("task-delete"));

    await waitFor(() => {
      expect(deleteTask).toHaveBeenCalledWith("task-1");
    });
  });
});
