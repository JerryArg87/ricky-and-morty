import { Directive, ElementRef, OnInit } from '@angular/core';

@Directive({
  selector: '[appUppercase]'
})

export class UppercaseDirective implements OnInit {
  constructor(private el: ElementRef) {}

  ngOnInit() {
    const content = this.el.nativeElement.innerText;
    this.el.nativeElement.innerText = content.toUpperCase();
  }
}
