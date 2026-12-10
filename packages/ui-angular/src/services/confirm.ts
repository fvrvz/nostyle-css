import { Service } from "@angular/core";
import {
  createConfirmService,
  type ConfirmService as CoreConfirmService,
} from "@nostyle/core/services";

@Service({ autoProvided: true })
export class ConfirmService {
  readonly store: CoreConfirmService = createConfirmService();
  ask = this.store.ask;
  resolve = this.store.resolve;
}
