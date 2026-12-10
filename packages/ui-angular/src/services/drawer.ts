import { Service } from "@angular/core";
import {
  createDrawerService,
  type DrawerService as CoreDrawerService,
} from "@nostyle/core/services";

@Service({ autoProvided: true })
export class DrawerService {
  readonly store: CoreDrawerService = createDrawerService();
  open = this.store.open;
  close = this.store.close;
  closeAll = this.store.closeAll;
}
