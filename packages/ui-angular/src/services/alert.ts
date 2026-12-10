import { Service } from "@angular/core";
import {
  createAlertService,
  type AlertService as CoreAlertService,
} from "@nostyle/core/services";

@Service()
export class AlertService {
  readonly store: CoreAlertService = createAlertService();
  show = this.store.show;
  dismiss = this.store.dismiss;
  clear = this.store.clear;
}
