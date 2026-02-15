import { Directive, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlightTask]',
  standalone: true
})
export class HighlightTaskDirective implements OnInit {
  @Input() appHighlightTask: boolean = false;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit(): void {
    if (this.appHighlightTask) {
      this.renderer.setStyle(this.el.nativeElement, 'background-color', '#d4f4dd');
      this.renderer.setStyle(this.el.nativeElement, 'border-left', '4px solid #2ecc71');
      this.renderer.setStyle(this.el.nativeElement, 'opacity', '0.8');
    }
  }
}