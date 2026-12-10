---
title: Debounce & Throttle
description: Framework-native reactive debounce and throttle primitives with automatic cleanup.
---

# Debounce & Throttle

Every `@nostyle/*` package exports framework-native debounce and throttle primitives with automatic lifecycle cleanup, used internally by `DataTable` search and available for your own apps.

## Framework Primitives

| Package | Reactive Value / Signal | Callback / Controller |
| :--- | :--- | :--- |
| `@nostyle/react` | `useDebouncedValue`, `useThrottledValue` | `useDebouncedCallback`, `useThrottledCallback` |
| `@nostyle/vue` | `useDebouncedRef`, `useThrottledRef` | `useDebouncedFn`, `useThrottledFn` |
| `@nostyle/svelte` | `createDebouncedStore`, `createThrottledStore` | `createDebouncedFn`, `createThrottledFn` |
| `@nostyle/solid` | `useDebouncedSignal`, `useThrottledSignal` | `useDebouncedFn`, `useThrottledFn` |
| `@nostyle/angular` | `debouncedSignal`, `throttledSignal` | `debouncedCallback`, `throttledCallback` |
| `@nostyle/elements` | `DebounceController` (Lit `ReactiveController`) | `ThrottleController` (Lit `ReactiveController`) |

## Angular 22+ (Signals + `effect` cleanup)

```ts
import { signal } from "@angular/core";
import { debouncedSignal } from "@nostyle/angular";

const query = signal("");
const debouncedQuery = debouncedSignal(query, 250);
```

## Vue 3.4+ (`watch` + callback cleanup)

```ts
import { ref } from "vue";
import { useDebouncedRef } from "@nostyle/vue";

const search = ref("");
const debouncedSearch = useDebouncedRef(search, 250);
```

## React 19

```tsx
import { useState } from "react";
import { useDebouncedValue } from "@nostyle/react";

const [search, setSearch] = useState("");
const debouncedSearch = useDebouncedValue(search, 250);
```
