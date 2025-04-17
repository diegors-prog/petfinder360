import { APP_INITIALIZER, ApplicationConfig, inject, provideZoneChangeDetection } from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import { PreloadAllModules, provideRouter, withInMemoryScrolling, withPreloading } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { INITIAL_CONFIG, provideNgxMask } from 'ngx-mask';
import { TranslocoService, provideTransloco } from '@ngneat/transloco';

import { routes } from './app.routes';
import { TranslocoHttpLoader } from './core/transloco/transloco.http-loader';
import { firstValueFrom } from 'rxjs';

export const appConfig: ApplicationConfig = {
  providers: [
    provideAnimations(),
    provideHttpClient(),
    provideNgxMask(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(
      routes,
      withPreloading(PreloadAllModules),
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled' })
    ),
    // Transloco Config
    provideTransloco({
      config: {
          availableLangs: [
              {
                id: 'en',
                label: 'English',
              },
              {
                id: 'es',
                label: 'Español',
              },
              {
                id: 'pt',
                label: 'Português',
              },
          ],
          defaultLang: 'en',
          fallbackLang: 'en',
          reRenderOnLangChange: true,
          prodMode: true,
      },
      loader: TranslocoHttpLoader,
    }),
    {
      // Preload the default language before the app starts to prevent empty/jumping content
      provide: APP_INITIALIZER,
      useFactory: () => {
          const translocoService = inject(TranslocoService);
          const activeLang = localStorage.getItem('lang');
          if (activeLang) {
              translocoService.setActiveLang(activeLang);
              return () =>
                  firstValueFrom(translocoService.load(activeLang));
          } else {
              const defaultLang = translocoService.getDefaultLang();
              translocoService.setActiveLang(defaultLang);
              return () =>
                  firstValueFrom(translocoService.load(defaultLang));
          }
      },
      multi: true,
    },
  ],
};
