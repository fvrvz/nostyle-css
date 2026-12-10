<script setup lang="ts">
export interface PropRow {
  name: string;
  type: string;
  default?: string;
  required?: boolean;
  description: string;
}

defineProps<{
  title?: string;
  rows: PropRow[];
}>();
</script>

<template>
  <section class="ns-props-card rounded-lg border my-6 overflow-hidden">
    <header v-if="title" class="ns-props-header px-5 py-3 border-b">
      <h3 class="m-0 text-sm font-semibold">{{ title }}</h3>
    </header>
    <div class="ns-props-scroll">
      <table class="ns-props-table">
        <thead>
          <tr>
            <th>Prop</th>
            <th>Type</th>
            <th>Default</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row.name">
            <td>
              <code class="ns-prop-name">{{ row.name }}</code>
              <span v-if="row.required" class="ns-prop-req" title="Required">*</span>
            </td>
            <td>
              <code class="ns-prop-type">{{ row.type }}</code>
            </td>
            <td>
              <code v-if="row.default" class="ns-prop-default">{{ row.default }}</code>
              <span v-else class="text-muted">—</span>
            </td>
            <td class="ns-prop-desc">{{ row.description }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
.ns-props-card {
  border: 1px solid var(--ns-border);
  border-radius: var(--ns-radius-lg, 12px);
  background: var(--ns-surface);
  margin-block: 1.5rem;
  overflow: hidden;
}
.ns-props-header {
  padding: 0.875rem 1.25rem;
  background: var(--ns-surface-alt);
  border-bottom: 1px solid var(--ns-border);
}
.ns-props-scroll {
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}
.ns-props-table {
  display: table !important;
  width: 100% !important;
  min-width: 640px;
  border-collapse: collapse;
  font-size: 0.875rem;
  text-align: left;
  margin: 0 !important;
}
.ns-props-table th {
  padding: 0.75rem 1.25rem;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--ns-muted);
  background: var(--ns-surface-alt);
  border-bottom: 1px solid var(--ns-border);
  white-space: nowrap;
}
.ns-props-table td {
  padding: 0.875rem 1.25rem;
  border-bottom: 1px solid var(--ns-border);
  vertical-align: middle;
}
.ns-props-table td:nth-child(1),
.ns-props-table td:nth-child(3) {
  white-space: nowrap;
}
.ns-props-table td:nth-child(4) {
  min-width: 15rem;
  white-space: normal;
  line-height: 1.55;
}
.ns-props-table tbody tr:last-child td {
  border-bottom: none;
}
.ns-props-table tbody tr:hover {
  background: color-mix(in srgb, var(--ns-surface-alt) 60%, transparent);
}
.ns-prop-name {
  font-weight: 600;
  color: var(--ns-primary);
  background: color-mix(in srgb, var(--ns-primary) 10%, transparent) !important;
  padding: 0.2rem 0.5rem !important;
  border-radius: var(--ns-radius-sm);
  white-space: nowrap;
  word-break: normal !important;
}
.ns-prop-req {
  color: #dc2626;
  font-weight: 700;
  margin-left: 0.25rem;
}
.ns-prop-type {
  font-size: 0.8125rem;
  color: var(--ns-text);
  background: var(--ns-surface-alt) !important;
  padding: 0.2rem 0.5rem !important;
  border-radius: var(--ns-radius-sm);
  white-space: nowrap;
  word-break: normal !important;
}
.ns-prop-default {
  font-size: 0.8125rem;
  color: var(--ns-muted);
  background: var(--ns-surface-alt) !important;
  padding: 0.2rem 0.5rem !important;
  border-radius: var(--ns-radius-sm);
  white-space: nowrap;
  word-break: normal !important;
}
.ns-prop-desc {
  color: var(--ns-muted);
  line-height: 1.55;
  min-width: 14rem;
}
</style>
