import {
  ApplicationConfig,
  importProvidersFrom,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection
} from '@angular/core';
import {provideRouter} from '@angular/router';

import {routes} from './app.routes';
import {
  NbAlertModule,
  NbDialogModule, NbInputModule,
  NbLayoutModule,
  NbMenuModule,
  NbProgressBarModule,
  NbSidebarModule,
  NbThemeModule,
  NbToastrModule, NbTreeGridModule
} from '@nebular/theme';
import {NbEvaIconsModule} from '@nebular/eva-icons';
import {provideAnimations} from '@angular/platform-browser/animations';
import {provideHttpClient, withInterceptors} from '@angular/common/http';
import {urlInterceptor} from './interceptors/url-interceptor';
import {tokenInterceptor} from './interceptors/token-interceptor';
import {forbiddenInterceptor} from './interceptors/forbidden-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [

    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({eventCoalescing: true}),
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([urlInterceptor, tokenInterceptor, forbiddenInterceptor]),
    ),
    provideAnimations(),
    importProvidersFrom(
      NbThemeModule.forRoot({name: 'default'}),
      NbLayoutModule,
      NbMenuModule.forRoot(),
      NbSidebarModule.forRoot(),
      NbEvaIconsModule,
      NbToastrModule.forRoot(),
      NbDialogModule.forRoot(),
      NbInputModule,
      NbTreeGridModule,
      NbAlertModule,
      NbProgressBarModule,
    ),

  ]
};
