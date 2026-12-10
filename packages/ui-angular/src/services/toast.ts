import {
  inject,
  InjectionToken,
  Service,
  type Provider,
} from "@angular/core";
import { createToastStore, type ToastStore } from "@nostyle/core/machines/toast";

const toastServiceDefaultDuration = new InjectionToken<number>(
  "NoStyle ToastService default duration"
);

@Service()
export class ToastService {
  readonly store: ToastStore = createToastStore(
    inject(toastServiceDefaultDuration, { optional: true }) ?? 4500
  );
}

export function provideToastService(
  defaultDurationMs = 4500
): Provider[] {
  return [
    ToastService,
    { provide: toastServiceDefaultDuration, useValue: defaultDurationMs },
  ];
}
