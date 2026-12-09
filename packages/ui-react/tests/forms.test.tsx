import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Check } from "lucide";
import { createIconRegistry } from "@fayso/ui-core/icons";
import {
  Button,
  Checkbox,
  DatePicker,
  Icon,
  IconProvider,
  Input,
  RadioGroup,
  Select,
  Switch
} from "../src/index.js";

describe("@fayso/ui-react forms & controls", () => {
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
      <Input label="Email" hint="Work email" error="Invalid address" required />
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

  it("toggles Switch, Checkbox, RadioGroup, Select, and DatePicker", () => {
    const onDateChange = vi.fn();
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
        <Select
          label="Framework"
          options={[
            { value: "react", label: "React" },
            { value: "vue", label: "Vue" }
          ]}
        />
        <DatePicker
          label="Start Date"
          defaultValue="2026-12-09"
          onValueChange={onDateChange}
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

    fireEvent.click(screen.getByRole("combobox"));
    fireEvent.click(screen.getByRole("option", { name: "Vue" }));
    expect(screen.getByRole("combobox").textContent).toContain("Vue");

    fireEvent.click(screen.getByLabelText("Start Date"));
    fireEvent.click(screen.getByRole("button", { name: "2026-12-10" }));
    expect(onDateChange).toHaveBeenCalledWith("2026-12-10");
  });
});
