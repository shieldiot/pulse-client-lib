import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { InjectionToken } from '@angular/core';

export class AppConfig {
    api: string = '';
}

export const APP_CONFIG = new InjectionToken<AppConfig>('CLIENT_LIB_APP_CONFIG');

export function provideClientLib(config: AppConfig): EnvironmentProviders {
    return makeEnvironmentProviders([
        { provide: APP_CONFIG, useValue: config },
    ]);
}
