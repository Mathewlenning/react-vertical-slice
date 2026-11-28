import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { TaskDetailsPage } from "../components/TaskDetailsPage";
import { readTask } from "../data/model";

vi.mock("../data/model", () => ({
  readTask: vi.fn(),
}));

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
});
