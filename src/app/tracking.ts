import {
  Directive,
  ElementRef,
  HostListener,
  Input
} from '@angular/core';

@Directive({
  selector: '[appTracking]',
  standalone: true
})
export class TrackingDirective {

  @Input() trackingTag = '';

  constructor(private el: ElementRef) {}

  @HostListener('click')
  onClick() {

    console.log('Tracking tag:', this.trackingTag);

    const element = this.el.nativeElement;

    element.style.backgroundColor = 'yellow';
  }

}