import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { Store } from '@ngrx/store';

import {
  trigger,
  state,
  style,
  transition,
  animate
} from '@angular/animations';

import { TrackingDirective } from '../tracking';

@Component({
  selector: 'app-counter',

  standalone: true,

  imports: [
    CommonModule,
    TrackingDirective
  ],

  templateUrl: './counter.html',

  animations: [
    trigger('grow', [

      state('small', style({
        transform: 'scale(1)',
        backgroundColor: 'lightblue'
      })),

      state('big', style({
        transform: 'scale(1.2)',
        backgroundColor: 'lightgreen'
      })),

      transition('small <=> big', animate('300ms ease-in'))

    ])
  ]
})
export class CounterComponent {

  currentState = 'small';

  clicks = 0;

  constructor(private store: Store<any>) {

    this.store.select('appState')
      .subscribe((state) => {

        this.clicks = state.clicks;

      });
  }

  increase() {

    this.store.dispatch({
      type: 'INCREMENT'
    });

    this.currentState =
      this.currentState === 'small'
        ? 'big'
        : 'small';
  }

}