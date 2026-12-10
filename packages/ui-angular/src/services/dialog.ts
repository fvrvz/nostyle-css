import { Service } from "@angular/core";
import {
  createDialogService,
  type DialogService as CoreDialogService,
} from "@nostyle/core/services";

@Service({ autoProvided: true })
export class DialogService {
  readonly store: CoreDialogService = createDialogService();
  open = this.store.open;
  close = this.store.close;
  closeAll = this.store.closeAll;
}
