import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { ChatAssistantComponent } from './app/app.component';

bootstrapApplication(ChatAssistantComponent, appConfig)
  .catch((err) => console.error(err));
