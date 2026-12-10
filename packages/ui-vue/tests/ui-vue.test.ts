import { describe, expect, it, vi } from "vitest";
import { mount } from "@vue/test-utils";
import { effectScope, nextTick, ref } from "vue";
import { Check } from "lucide";
import {
  Button,
  Icon,
  Input,
  Pagination,
  Progress,
  Select,
  Switch,
  Tabs,
  useDebouncedRef
} from "../src/index.js";

describe("@nostyle/vue", () => {
  it("renders Button with type='button' and aria-disabled", async () => {
    const onClick = vi.fn();
    const wrapper = mount(Button, {
      props: { ariaDisabled: true, onClick },
      slots: { default: "Save" }
    });
    const btn = wrapper.find("button");
    expect(btn.attributes("type")).toBe("button");
    expect(btn.attributes("aria-disabled")).toBe("true");
    await btn.trigger("click");
    expect(onClick).not.toHaveBeenCalled();
  });

  it("renders Input with explicit label for/id and error description", () => {
    const wrapper = mount(Input, {
      props: { label: "Email", error: "Required", required: true }
    });
    const input = wrapper.find("input");
    const label = wrapper.find("label");
    expect(label.attributes("for")).toBe(input.attributes("id"));
    expect(input.attributes("aria-invalid")).toBe("true");
  });

  it("renders Progress with native progress semantics", () => {
    const wrapper = mount(Progress, {
      props: { value: 40, max: 80, label: "Upload" }
    });
    const progress = wrapper.find("progress");

    expect(progress.exists()).toBe(true);
    expect(progress.attributes("aria-label")).toBe("Upload");
    expect(progress.attributes("max")).toBe("80");
    expect(progress.attributes("value")).toBe("40");
  });

  it("renders Icon, Switch, Tabs, Select, and Pagination", async () => {
    const iconWrap = mount(Icon, { props: { icon: Check, ariaLabel: "Done" } });
    expect(iconWrap.find("svg").attributes("aria-label")).toBe("Done");

    const sw = mount(Switch, { props: { label: "Notify", modelValue: false } });
    await sw.find("button").trigger("click");
    expect(sw.emitted("update:modelValue")?.[0]).toEqual([true]);

    const tabs = mount(Tabs, {
      props: {
        ariaLabel: "Sections",
        items: [
          { value: "a", label: "Tab A", content: "Content A" },
          { value: "b", label: "Tab B", content: "Content B" }
        ]
      }
    });
    await tabs.findAll('[role="tab"]')[1]?.trigger("click");
    expect(tabs.emitted("update:modelValue")?.[0]).toEqual(["b"]);

    const sel = mount(Select, {
      props: {
        options: [
          { value: "vue", label: "Vue" },
          { value: "astro", label: "Astro" }
        ]
      }
    });
    await sel.find("button").trigger("click");
    await sel.findAll('[role="option"]')[1]?.trigger("click");
    expect(sel.emitted("update:modelValue")?.[0]).toEqual(["astro"]);

    const pag = mount(Pagination, { props: { page: 1, totalPages: 4 } });
    await pag.find('[aria-label="Page 3"]').trigger("click");
    expect(pag.emitted("update:page")?.[0]).toEqual([3]);
  });

  it("cancels stale debounced ref updates when its source changes", async () => {
    vi.useFakeTimers();
    const scope = effectScope();
    const source = ref("initial");

    try {
      const debounced = scope.run(() => useDebouncedRef(source, 100));
      source.value = "stale";
      await nextTick();
      vi.advanceTimersByTime(50);
      source.value = "latest";
      await nextTick();
      vi.advanceTimersByTime(100);

      expect(debounced?.value).toBe("latest");
    } finally {
      scope.stop();
      vi.useRealTimers();
    }
  });
});
