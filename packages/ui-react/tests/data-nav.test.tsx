import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import {
  Accordion,
  Alert,
  Breadcrumb,
  CommandPalette,
  DataTable,
  NativeAccordion,
  Pagination,
  Progress,
  Table,
  Tabs
} from "../src/index.js";

describe("@nostyle/react data, navigation & feedback", () => {
  afterEach(() => {
    cleanup();
  });

  it("handles Tabs, NativeAccordion, and Accordion", () => {
    render(
      <>
        <Tabs
          ariaLabel="Docs"
          items={[
            { value: "one", label: "One", content: <div>Panel One</div> },
            { value: "two", label: "Two", content: <div>Panel Two</div> }
          ]}
        />
        <NativeAccordion
          ariaLabel="FAQ"
          items={[{ value: "q1", title: "Question 1", content: "Answer 1" }]}
        />
        <Accordion
          ariaLabel="Custom FAQ"
          items={[{ value: "c1", title: "Custom 1", content: "Custom Answer" }]}
        />
      </>
    );

    fireEvent.click(screen.getByRole("tab", { name: "Two" }));
    expect(screen.getByText("Panel Two")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Custom 1" }));
    expect(screen.getByText("Custom Answer")).toBeTruthy();
  });

  it("handles CommandPalette, Table, DataTable, Pagination, and Feedback", () => {
    const onRun = vi.fn();
    const onPage = vi.fn();
    render(
      <>
        <CommandPalette
          items={[{ id: "open", label: "Open Project", onSelect: onRun }]}
        />
        <Table
          caption="Users"
          columns={[{ key: "name", header: "Name", render: (r) => r.name }]}
          rows={[{ id: "1", name: "Ada" }]}
          getRowKey={(r) => r.id}
        />
        <DataTable
          caption="Projects"
          columns={[
            {
              key: "name",
              header: "Project",
              sortable: true,
              sortValue: (r) => r.name,
              render: (r) => r.name
            }
          ]}
          rows={[
            { id: "1", name: "Zeta" },
            { id: "2", name: "Alpha" }
          ]}
          getRowKey={(r) => r.id}
          getSearchText={(r) => r.name}
        />
        <Pagination page={2} totalPages={5} onPageChange={onPage} />
        <Alert variant="info" title="Heads up">
          Info message
        </Alert>
        <Progress value={50} label="Upload" />
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "UI" }]} />
      </>
    );

    fireEvent.click(screen.getByRole("option", { name: "Open Project" }));
    expect(onRun).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: "Page 3" }));
    expect(onPage).toHaveBeenCalledWith(3);

    fireEvent.click(screen.getByRole("button", { name: "Project" }));
    const cells = screen.getAllByRole("cell");
    expect(cells[1]?.textContent).toBe("Alpha");

    const progress = screen.getByRole("progressbar", { name: "Upload" });
    expect(progress.tagName).toBe("PROGRESS");
    expect(progress.getAttribute("max")).toBe("100");
    expect(progress.getAttribute("value")).toBe("50");
  });
});
