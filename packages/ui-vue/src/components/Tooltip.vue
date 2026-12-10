<script setup lang="ts">
import { createTooltipController, type TooltipPosition } from "@nostyle/core/machines/tooltip";
import { useCoreStore } from "../services.js";

const props = withDefaults(
  defineProps<{
    content: string;
    position?: TooltipPosition;
    arrow?: boolean;
  }>(),
  {
    position: "top",
    arrow: true,
  }
);

const controller = createTooltipController({ position: props.position, arrow: props.arrow });
const state = useCoreStore(controller);
</script>

<template>
  <span
    class="ns-tooltip-anchor"
    @mouseenter="controller.open()"
    @mouseleave="controller.close()"
    @focusin="controller.open()"
    @focusout="controller.close()"
  >
    <slot :aria-describedby="controller.id" />
    <Transition name="ns-fade">
      <span
        v-if="state.open"
        :id="controller.id"
        role="tooltip"
        class="ns-floating-tooltip"
        :data-position="state.position"
        :data-arrow="String(state.arrow)"
      >
        {{ content }}
      </span>
    </Transition>
  </span>
</template>
