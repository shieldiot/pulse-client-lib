import { NgModule, ModuleWithProviders } from '@angular/core';
import { CommonModule } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import { APP_CONFIG, AppConfig } from './config';

@NgModule({
  imports: [CommonModule]
})
export class NgxPulseiotLibModule {
  static forRoot(config: AppConfig): ModuleWithProviders<NgxPulseiotLibModule> {
    return {
      ngModule: NgxPulseiotLibModule,
      providers: [
        provideHttpClient(),
        { provide: APP_CONFIG, useValue: config }
      ]
    };
  }
}

