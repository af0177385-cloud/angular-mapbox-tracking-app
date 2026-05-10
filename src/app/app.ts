import { Component } from '@angular/core';

import { MapComponent } from './map/map';
import { CounterComponent } from './counter/counter';

@Component({
  selector: 'app-root',
  standalone: true,

  imports: [
    MapComponent,
    CounterComponent
  ],

  template: `
    <h1>Proyecto Angular Coursera</h1>

    <app-map />

    <hr>

    <app-counter />
  `
})
export class AppComponent {}