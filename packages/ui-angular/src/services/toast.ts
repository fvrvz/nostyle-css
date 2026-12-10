import { Service } from "@angular/core";
import { createToastStore, type ToastStore } from "@nostyle/core/machines/toast";

@Service({ autoProvided: true })
export class ToastService {
  readonly store: ToastStore;
  constructor(defaultDurationMs = 4500) {
    this.store = createToastStore(defaultDurationMs);
  }
}
