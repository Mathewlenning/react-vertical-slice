import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes, useNavigate } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { TaskDetailsPage } from "../components/TaskDetailsPage";
import { readTask } from "../data/model";

vi.mock("../data/model", () => ({
  readTask: vi.fn(),
}));

function TaskSwitcher() {
  const navigate = useNavigate();

  return (
    <button data-testid="switch-task" onClick={() => navigate("/tasks/task-2")} type="button">
      Switch task
    </button>
  );
}

describe("TaskDetailsPage", () => {
  beforeEach(() => {
    vi.mocked(readTask).mockResolvedValue({
      task_id: "task-1",
      task_name: "Prepare release notes",
      is_complete: false,
    });
  });

  it("reads route data through the feature model", async () => {
    render(
      <MemoryRouter initialEntries={["/tasks/task-1"]}>
        <Routes>
          <Route path="/tasks/:task_id" element={<TaskDetailsPage />} />
        </Routes>
      </MemoryRouter>,
    );

    await screen.findByTestId("task-detail");

    await waitFor(() => {
      expect(readTask).toHaveBeenCalledWith("task-1");
    });
  });

  it("shows loading state when the route changes to another task", async () => {
    const user = userEvent.setup();
    let resolve_second_task: (task: {
      task_id: string;
      task_name: string;
      is_complete: boolean;
    } | null) => void = () => {};

    vi.mocked(readTask).mockImplementation((task_id) => {
      if (task_id === "task-1") {
        return Promise.resolve({
          task_id: "task-1",
          task_name: "First task",
          is_complete: false,
        });
      }

      return new Promise((resolve) => {
        resolve_second_task = resolve;
      });
    });

    render(
      <MemoryRouter initialEntries={["/tasks/task-1"]}>
        <TaskSwitcher />
        <Routes>
          <Route path="/tasks/:task_id" element={<TaskDetailsPage />} />
        </Routes>
      </MemoryRouter>,
    );

    await screen.findByTestId("task-detail");
    await user.click(screen.getByTestId("switch-task"));

    expect(await screen.findByTestId("task-detail-loading")).toBeInTheDocument();

    resolve_second_task({
      task_id: "task-2",
      task_name: "Second task",
      is_complete: true,
    });

    await waitFor(() => {
      expect(screen.getByTestId("task-status")).toHaveAttribute("data-status", "complete");
    });
  });
});
