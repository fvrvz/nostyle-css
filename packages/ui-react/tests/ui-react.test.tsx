import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Check } from "lucide";
import { createIconRegistry } from "@fayso/ui-core/icons";
import {
  Accordion,
  Alert,
  Breadcrumb,
  Button,
  Checkbox,
  CommandPalette,
  DataTable,
  DatePicker,
  Drawer,
  DropdownMenu,
  Icon,
  IconProvider,
  Input,
  NativeAccordion,
  Pagination,
  Progress,
  RadioGroup,
  Select,
  Switch,
  Table,
  Tabs,
  ToastProvider,
  useToast
} from "../src/index.js";

function ToastTester() {
  const { toast } = useToast();
  return (
    <Button onClick={() => toast({ title: "Saved", variant: "success" })}>
      Trigger Toast
    </Button>
  );
}

describe("@fayso/ui-react", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders Button with default type='button' and aria-disabled support", () => {
    const onClick = vi.fn();
    render(
      <Button ariaDisabled onClick={onClick}>
        Save
      </Button>
    );
    const btn = screen.getByRole("button", { name: "Save" });
    expect(btn.getAttribute("type")).toBe("button");
    expect(btn.getAttribute("aria-disabled")).toBe("true");
    fireEvent.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("associates Input label, hint, and error via for/id and aria-describedby", () => {
    render(
      <Input
        label="Email"
        hint="Work email"
        error="Invalid address"
        required
      />
    );
    const input = screen.getByLabelText(/Email/);
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.getAttribute("aria-describedby")).toContain("-hint");
    expect(input.getAttribute("aria-describedby")).toContain("-error");
  });

  it("renders Icon via registry and inline Lucide/custom overrides", () => {
    const registry = createIconRegistry({ ok: Check });
    const { container } = render(
      <IconProvider registry={registry}>
        <Icon name="ok" ariaLabel="Confirmed" />
        <Icon icon={<span data-testid="custom-icon">★</span>} />
      </IconProvider>
    );
    expect(screen.getByRole("img", { name: "Confirmed" })).toBeTruthy();
    expect(container.querySelector('[data-testid="custom-icon"]')).toBeTruthy();
  });

  it("toggles Switch, Checkbox, and RadioGroup", () => {
    render(
      <>
        <Switch label="Dark mode" />
        <Checkbox label="Accept terms" />
        <RadioGroup
          legend="Plan"
          options={[
            { value: "free", label: "Free" },
            { value: "pro", label: "Pro" }
          ]}
        />
      </>
    );

    const sw = screen.getByRole("switch");
    fireEvent.click(sw);
    expect(sw.getAttribute("aria-checked")).toBe("true");

    const cb = screen.getByRole("checkbox");
    fireEvent.click(cb);
    expect(cb.getAttribute("aria-checked")).toBe("true");

    const pro = screen.getByRole("radio", { name: "Pro" });
    fireEvent.click(pro);
    expect(pro.getAttribute("aria-checked")).toBe("true");
  });

  it("handles Select, Tabs, and both NativeAccordion & Accordion", () => {
    render(
      <>
        <Select
          label="Framework"
          options={[
            { value: "react", label: "React" },
            { value: "vue", label: "Vue" }
          ]}
        />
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

    fireEvent.click(screen.getByRole("combobox"));
    fireEvent.click(screen.getByRole("option", { name: "Vue" }));
    expect(screen.getByRole("combobox").textContent).toContain("Vue");

    fireEvent.click(screen.getByRole("tab", { name: "Two" }));
    expect(screen.getByText("Panel Two")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Custom 1" }));
    expect(screen.getByText("Custom Answer")).toBeTruthy();
  });

  it("renders Toast, CommandPalette, Table, Pagination, and Feedback", () => {
    const onRun = vi.fn();
    const onPage = vi.fn();
    render(
      <ToastProvider>
        <ToastTester />
        <CommandPalette
          items={[{ id: "open", label: "Open Project", onSelect: onRun }]}
        />
        <Table
          caption="Users"
          columns={[{ key: "name", header: "Name", render: (r) => r.name }]}
          rows={[{ id: "1", name: "Ada" }]}
          getRowKey={(r) => r.id}
        />
        <Pagination page={2} totalPages={5} onPageChange={onPage} />
        <Alert variant="info" title="Heads up">
          Info message
        </Alert>
        <Progress value={50} label="Upload" />
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "UI" }]} />
      </ToastProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: "Trigger Toast" }));
    expect(screen.getByText("Saved")).toBeTruthy();

    fireEvent.click(screen.getByRole("option", { name: "Open Project" }));
    expect(onRun).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: "Page 3" }));
    expect(onPage).toHaveBeenCalledWith(3);
  });

  it("renders Drawer, DropdownMenu, DatePicker, and DataTable", () => {
    const onMenu = vi.fn();
    const onDrawerChange = vi.fn();
    const onDateChange = vi.fn();
    render(
      <>
        <Drawer open onOpenChange={onDrawerChange} title="Settings">
          <p>Drawer body</p>
        </Drawer>
        <DropdownMenu
          label="Actions"
          items={[{ id: "copy", label: "Copy", onSelect: onMenu }]}
        />
        <DatePicker
          label="Start Date"
          defaultValue="2026-12-09"
          onValueChange={onDateChange}
        />
        <DataTable
          caption="Projects"
          columns={[
            {
              key: "name",
              header: "Name",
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
      </>
    );

    expect(screen.getByText("Drawer body")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Close drawer" }));
    expect(onDrawerChange).toHaveBeenCalledWith(false);

    fireEvent.click(screen.getByRole("button", { name: "Actions" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Copy" }));
    expect(onMenu).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByLabelText("Start Date"));
    fireEvent.click(screen.getByRole("button", { name: "2026-12-10" }));
    expect(onDateChange).toHaveBeenCalledWith("2026-12-10");

    fireEvent.click(screen.getByRole("button", { name: "Name" }));
    const cells = screen.getAllByRole("cell");
    expect(cells[0]?.textContent).toBe("Alpha");
  });
});
