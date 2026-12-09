import {
  defineComponent,
  h,
  onMounted,
  onUnmounted,
  ref,
  shallowRef,
  watch,
  type PropType,
  type ShallowRef,
  type VNodeChild
} from "vue";
import { Check, ChevronDown, ChevronLeft, ChevronRight, X } from "lucide";
import {
  defaultIconRegistry,
  type IconRegistry,
  type LucideIconNode
} from "@fayso/ui-core/icons";
import { createId } from "@fayso/ui-core/a11y";
import {
  bindDialogLightDismiss,
  closeTopLayerDialog,
  type DialogCloseBehavior
} from "@fayso/ui-core/machines/dialog";
import { createSwitchController } from "@fayso/ui-core/machines/controls";
import { createTabsController, type TabItem } from "@fayso/ui-core/machines/tabs";
import {
  createSelectController,
  type SelectOption
} from "@fayso/ui-core/machines/select";
import { getPaginationRange } from "@fayso/ui-core/machines/pagination";
import {
  createThemeService,
  THEME_PRESETS,
  type ThemeServiceOptions
} from "@fayso/ui-core/theme";

export { THEME_PRESETS };

export function useNsTheme(options?: ThemeServiceOptions) {
  const service = createThemeService(options);
  const state = useCoreStore(service);
  onUnmounted(() => service.destroy());
  return {
    state,
    setMode: service.setMode,
    toggleMode: service.toggleMode,
    setPrimaryColor: service.setPrimaryColor,
    setTokens: service.setTokens,
    applyPreset: service.applyPreset,
    resetTokens: service.resetTokens
  };
}

export type { SelectOption, TabItem };

export function useCoreStore<T>(store: {
  getState: () => T;
  subscribe: (fn: (s: T) => void) => () => void;
}): ShallowRef<T> {
  const state = shallowRef<T>(store.getState());
  const unsubscribe = store.subscribe((next) => {
    state.value = next;
  });
  onUnmounted(unsubscribe);
  return state;
}

export const NsIcon = defineComponent({
  name: "NsIcon",
  props: {
    name: { type: String, required: false },
    icon: { type: Array as unknown as PropType<LucideIconNode>, required: false },
    registry: {
      type: Object as PropType<IconRegistry>,
      default: () => defaultIconRegistry
    },
    size: { type: [Number, String], default: 18 },
    strokeWidth: { type: Number, default: 2 },
    ariaLabel: { type: String, required: false }
  },
  setup(props) {
    return () => {
      let node: LucideIconNode | undefined = props.icon;
      if (!node && props.name) {
        const entry = props.registry.get(props.name);
        if (entry?.kind === "lucide") node = entry.node;
        else if (entry?.kind === "svg") {
          return h("span", {
            innerHTML: entry.svg,
            role: props.ariaLabel ? "img" : undefined,
            "aria-label": props.ariaLabel,
            "aria-hidden": props.ariaLabel ? undefined : "true"
          });
        }
      }
      if (!node) return null;

      return h(
        "svg",
        {
          xmlns: "http://www.w3.org/2000/svg",
          width: props.size,
          height: props.size,
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": props.strokeWidth,
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          role: props.ariaLabel ? "img" : undefined,
          "aria-label": props.ariaLabel,
          "aria-hidden": props.ariaLabel ? undefined : "true"
        },
        node.map(([tag, attrs]) => h(tag, attrs as Record<string, unknown>))
      );
    };
  }
});

export const NsButton = defineComponent({
  name: "NsButton",
  props: {
    variant: { type: String, default: "primary" },
    size: { type: String, default: "md" },
    type: { type: String as PropType<"button" | "submit" | "reset">, default: "button" },
    disabled: { type: Boolean, default: false },
    ariaDisabled: { type: Boolean, default: false }
  },
  emits: ["click"],
  setup(props, { slots, emit }) {
    return () =>
      h(
        "button",
        {
          type: props.type,
          disabled: props.disabled,
          "aria-disabled": props.ariaDisabled ? "true" : undefined,
          class: [
            "btn",
            `btn-${props.variant}`,
            props.size !== "md" ? `btn-${props.size}` : ""
          ]
            .filter(Boolean)
            .join(" "),
          onClick: (e: MouseEvent) => {
            if (props.disabled || props.ariaDisabled) {
              e.preventDefault();
              return;
            }
            emit("click", e);
          }
        },
        slots.default?.()
      );
  }
});

export const NsInput = defineComponent({
  name: "NsInput",
  props: {
    id: { type: String, required: false },
    label: { type: String, required: true },
    modelValue: { type: String, default: "" },
    hint: { type: String, required: false },
    error: { type: String, required: false },
    required: { type: Boolean, default: false },
    type: { type: String, default: "text" }
  },
  emits: ["update:modelValue"],
  setup(props, { emit }) {
    const inputId = props.id ?? createId("ns-vue-input");
    const hintId = `${inputId}-hint`;
    const errorId = `${inputId}-error`;
    return () =>
      h("div", { class: "stack stack-sm" }, [
        h("label", { for: inputId, class: "font-medium text-sm" }, [
          props.label,
          props.required ? h("span", { "aria-hidden": "true" }, " *") : null
        ]),
        props.hint
          ? h("span", { id: hintId, class: "text-sm text-muted" }, props.hint)
          : null,
        h("input", {
          id: inputId,
          type: props.type,
          class: "input",
          value: props.modelValue,
          required: props.required,
          "aria-invalid": props.error ? "true" : undefined,
          "aria-describedby":
            [props.hint ? hintId : "", props.error ? errorId : ""]
              .filter(Boolean)
              .join(" ") || undefined,
          onInput: (e: Event) =>
            emit("update:modelValue", (e.target as HTMLInputElement).value)
        }),
        props.error
          ? h(
              "span",
              { id: errorId, role: "status", class: "text-sm text-danger" },
              props.error
            )
          : null
      ]);
  }
});

export const NsSwitch = defineComponent({
  name: "NsSwitch",
  props: {
    modelValue: { type: Boolean, default: false },
    label: { type: String, required: false },
    disabled: { type: Boolean, default: false }
  },
  emits: ["update:modelValue"],
  setup(props, { emit }) {
    const ctrl = createSwitchController({
      defaultChecked: props.modelValue,
      disabled: props.disabled
    });
    const state = useCoreStore(ctrl);

    return () => {
      const checked = props.modelValue ?? state.value.checked;
      return h("div", { class: "cluster" }, [
        h(
          "button",
          {
            ...ctrl.getSwitchProps(),
            class: "switch",
            "aria-checked": checked,
            "data-state": checked ? "checked" : "unchecked",
            disabled: props.disabled,
            onClick: () => {
              if (props.disabled) return;
              ctrl.toggle();
              emit("update:modelValue", !checked);
            }
          },
          [h("span", { class: "switch-thumb" })]
        ),
        props.label
          ? h("label", { for: ctrl.id, class: "text-sm" }, props.label)
          : null
      ]);
    };
  }
});

export const NsDialog = defineComponent({
  name: "NsDialog",
  props: {
    open: { type: Boolean, required: true },
    title: { type: String, required: true },
    closedBy: { type: String as PropType<DialogCloseBehavior>, default: "any" }
  },
  emits: ["update:open"],
  setup(props, { slots, emit }) {
    const dialogRef = ref<HTMLDialogElement | null>(null);
    const titleId = createId("ns-vue-dialog-title");
    let unbind = () => {};

    watch(
      () => props.open,
      (isOpen) => {
        const el = dialogRef.value;
        if (!el) return;
        if (isOpen && !el.open) {
          el.removeAttribute("data-closing");
          if (typeof el.showModal === "function") el.showModal();
          else el.setAttribute("open", "");
        } else if (!isOpen && el.open) {
          void closeTopLayerDialog(el);
        }
      }
    );

    onMounted(() => {
      const el = dialogRef.value;
      if (!el) return;
      if (props.closedBy === "any") {
        unbind = bindDialogLightDismiss(el, () => {
          void closeTopLayerDialog(el, undefined, () => emit("update:open", false));
        });
      }
    });

    onUnmounted(() => unbind());

    return () =>
      h(
        "dialog",
        {
          ref: dialogRef,
          class: "ns-dialog",
          "aria-labelledby": titleId,
          closedby: props.closedBy,
          onCancel: (e: Event) => {
            e.preventDefault();
            if (props.closedBy === "none") return;
            if (dialogRef.value) {
              void closeTopLayerDialog(dialogRef.value, undefined, () =>
                emit("update:open", false)
              );
            }
          }
        },
        [
          h("div", { class: "flex items-start justify-between gap-4 mb-3" }, [
            h("h1", { id: titleId, class: "text-lg font-semibold m-0" }, props.title),
            h(
              NsButton,
              {
                variant: "ghost",
                size: "icon",
                "aria-label": "Close dialog",
                onClick: () => emit("update:open", false)
              },
              () => h(NsIcon, { icon: X, size: 18 })
            )
          ]),
          slots.default?.()
        ]
      );
  }
});

export const NsTabs = defineComponent({
  name: "NsTabs",
  props: {
    ariaLabel: { type: String, required: true },
    items: {
      type: Array as PropType<Array<TabItem & { label: string; content?: VNodeChild }>>,
      required: true
    },
    modelValue: { type: String, required: false }
  },
  emits: ["update:modelValue"],
  setup(props, { emit }) {
    const ctrl = createTabsController({
      items: props.items,
      ...(props.modelValue !== undefined ? { defaultValue: props.modelValue } : {})
    });
    const state = useCoreStore(ctrl);

    return () => {
      const active = props.modelValue ?? state.value.value;
      return h("div", { class: "stack" }, [
        h(
          "div",
          { ...ctrl.getTabListProps(), "aria-label": props.ariaLabel, class: "tab-list" },
          props.items.map((item) => {
            const selected = active === item.value;
            return h(
              "button",
              {
                ...ctrl.getTabProps(item.value, item.disabled),
                type: "button",
                class: "tab",
                "aria-selected": selected,
                "data-state": selected ? "active" : "inactive",
                tabindex: selected ? 0 : -1,
                onClick: () => {
                  ctrl.select(item.value);
                  emit("update:modelValue", item.value);
                },
                onKeydown: (e: KeyboardEvent) => {
                  const next = ctrl.handleKeyDown(e.key, active);
                  if (next) emit("update:modelValue", next);
                }
              },
              item.label
            );
          })
        ),
        ...props.items.map((item) => {
          const isActive = active === item.value;
          return h(
            "div",
            {
              ...ctrl.getPanelProps(item.value),
              hidden: !isActive,
              tabindex: isActive ? 0 : undefined
            },
            item.content ?? undefined
          );
        })
      ]);
    };
  }
});

export const NsSelect = defineComponent({
  name: "NsSelect",
  props: {
    label: { type: String, required: false },
    options: { type: Array as PropType<SelectOption[]>, required: true },
    modelValue: { type: String, required: false },
    placeholder: { type: String, default: "Select an option" }
  },
  emits: ["update:modelValue"],
  setup(props, { emit }) {
    const ctrl = createSelectController({
      options: props.options,
      ...(props.modelValue !== undefined ? { defaultValue: props.modelValue } : {})
    });
    const state = useCoreStore(ctrl);

    return () => {
      const val = props.modelValue ?? state.value.value;
      const selected = props.options.find((o) => o.value === val);
      const triggerProps = ctrl.getTriggerProps();
      return h("div", { class: "stack stack-sm relative" }, [
        props.label
          ? h("label", { for: triggerProps.id, class: "font-medium text-sm" }, props.label)
          : null,
        h(
          "button",
          {
            ...triggerProps,
            type: "button",
            class: "select-trigger",
            onClick: () => ctrl.toggle()
          },
          [
            h("span", selected ? selected.label : props.placeholder),
            h(NsIcon, { icon: ChevronDown, size: 16 })
          ]
        ),
        state.value.open
          ? h(
              "div",
              { ...ctrl.getListboxProps(), class: "select-content" },
              props.options.map((opt, idx) =>
                h(
                  "div",
                  {
                    ...ctrl.getOptionProps(opt, idx),
                    "aria-selected": val === opt.value,
                    class: "select-item",
                    onClick: () => {
                      ctrl.select(opt.value);
                      emit("update:modelValue", opt.value);
                    }
                  },
                  [
                    h("span", opt.label),
                    val === opt.value ? h(NsIcon, { icon: Check, size: 15 }) : null
                  ]
                )
              )
            )
          : null
      ]);
    };
  }
});

export const NsPagination = defineComponent({
  name: "NsPagination",
  props: {
    page: { type: Number, required: true },
    totalPages: { type: Number, required: true }
  },
  emits: ["update:page"],
  setup(props, { emit }) {
    return () => {
      const tokens = getPaginationRange({
        page: props.page,
        totalPages: props.totalPages
      });
      return h("nav", { "aria-label": "Pagination", class: "pagination" }, [
        h(
          "button",
          {
            type: "button",
            class: "page-item",
            disabled: props.page <= 1,
            "aria-label": "Previous page",
            onClick: () => emit("update:page", Math.max(1, props.page - 1))
          },
          [h(NsIcon, { icon: ChevronLeft, size: 16 })]
        ),
        ...tokens.map((t) =>
          t === "ellipsis"
            ? h("span", { class: "px-2 text-muted", "aria-hidden": "true" }, "…")
            : h(
                "button",
                {
                  type: "button",
                  class: "page-item",
                  "aria-current": t === props.page ? "page" : undefined,
                  "aria-label": `Page ${t}`,
                  onClick: () => emit("update:page", t)
                },
                String(t)
              )
        ),
        h(
          "button",
          {
            type: "button",
            class: "page-item",
            disabled: props.page >= props.totalPages,
            "aria-label": "Next page",
            onClick: () =>
              emit("update:page", Math.min(props.totalPages, props.page + 1))
          },
          [h(NsIcon, { icon: ChevronRight, size: 16 })]
        )
      ]);
    };
  }
});
