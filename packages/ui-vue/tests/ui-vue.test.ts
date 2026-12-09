import { describe, expect, it, vi } from "vitest";
import { mount } from "@vue/test-utils";
import { Check } from "lucide";
import {
  NsButton,
  NsIcon,
  NsInput,
  NsPagination,
  NsSelect,
  NsSwitch,
  NsTabs
} from "../src/index.js";

describe("@fayso/ui-vue", () => {
  it("renders NsButton with type='button' and aria-disabled", async () => {
    const onClick = vi.fn();
    const wrapper = mount(NsButton, {
      props: { ariaDisabled: true, onClick },
      slots: { default: "Save" }
    });
    const btn = wrapper.find("button");
    expect(btn.attributes("type")).toBe("button");
    expect(btn.attributes("aria-disabled")).toBe("true");
    await btn.trigger("click");
    expect(onClick).not.toHaveBeenCalled();
  });

  it("renders NsInput with explicit label for/id and error description", () => {
    const wrapper = mount(NsInput, {
      props: { label: "Email", error: "Required", required: true }
    });
    const input = wrapper.find("input");
    const label = wrapper.find("label");
    expect(label.attributes("for")).toBe(input.attributes("id"));
    expect(input.attributes("aria-invalid")).toBe("true");
  });

  it("renders NsIcon, NsSwitch, NsTabs, NsSelect, and NsPagination", async () => {
    const iconWrap = mount(NsIcon, { props: { icon: Check, ariaLabel: "Done" } });
    expect(iconWrap.find("svg").attributes("aria-label")).toBe("Done");

    const sw = mount(NsSwitch, { props: { label: "Notify", modelValue: false } });
    await sw.find("button").trigger("click");
    expect(sw.emitted("update:modelValue")?.[0]).toEqual([true]);

    const tabs = mount(NsTabs, {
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

    const sel = mount(NsSelect, {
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

    const pag = mount(NsPagination, { props: { page: 1, totalPages: 4 } });
    await pag.find('[aria-label="Page 3"]').trigger("click");
    expect(pag.emitted("update:page")?.[0]).toEqual([3]);
  });
});
