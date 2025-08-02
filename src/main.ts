import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { CharactersPComponent } from './app/components/characters-p/characters-p.component';

bootstrapApplication(CharactersPComponent, appConfig)
  .catch((err) => console.error(err));
