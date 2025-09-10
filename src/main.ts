import { bootstrapApplication } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { provideRouter } from '@angular/router';   // 👈 add this
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';        // 👈 your routes file

bootstrapApplication(AppComponent, {
  providers: [
    importProvidersFrom(HttpClientModule),
    provideRouter(routes)   // ✅ router providers here
  ]
}).catch(err => console.error(err));
