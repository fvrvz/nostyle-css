import {
  inject,
  InjectionToken,
  Service,
  type Provider,
} from "@angular/core";
import {
  createThemeService,
  type ThemeService as CoreThemeService,
  type ThemeServiceOptions,
} from "@nostyle/core/theme";

const themeServiceOptions = new InjectionToken<ThemeServiceOptions>(
  "NoStyle ThemeService options"
);

@Service()
export class ThemeService {
  readonly service: CoreThemeService = createThemeService(
    inject(themeServiceOptions, { optional: true }) ?? {}
  );
}

export function provideThemeService(
  options: ThemeServiceOptions = {}
): Provider[] {
  return [
    ThemeService,
    { provide: themeServiceOptions, useValue: options },
  ];
}
