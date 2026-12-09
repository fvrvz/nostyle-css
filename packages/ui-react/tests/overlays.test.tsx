import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import {
  Button,
  Drawer,
  DropdownMenu,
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

describe("@fayso/ui-react overlays & toasts", () => {
  afterEach(() => {
    cleanup();
  });

  it("handles Drawer, DropdownMenu, and ToastProvider", () => {
    const onMenu = vi.fn();
    const onDrawerChange = vi.fn();

    render(
      <ToastProvider>
        <ToastTester />
        <Drawer open onOpenChange={onDrawerChange} title="Settings">
          <p>Drawer body</p>
        </Drawer>
        <DropdownMenu
          label="Actions"
          items={[{ id: "copy", label: "Copy", onSelect: onMenu }]}
        />
      </ToastProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: "Trigger Toast" }));
    expect(screen.getByText("Saved")).toBeTruthy();

    expect(screen.getByText("Drawer body")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Close drawer" }));
    expect(onDrawerChange).toHaveBeenCalledWith(false);

    fireEvent.click(screen.getByRole("button", { name: "Actions" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Copy" }));
    expect(onMenu).toHaveBeenCalledTimes(1);
  });
});
