import { Service } from "@angular/core";
import {
  createThemeService,
  type ThemeService as CoreThemeService,
  type ThemeServiceOptions,
} from "@nostyle/core/theme";

@Service({ autoProvided: true })
export class ThemeService {
  readonly service: CoreThemeService;
  constructor(options?: ThemeServiceOptions) {
    this.service = createThemeService(options);
  }
}
