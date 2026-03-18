import { AfterViewInit, Directive, ElementRef, HostBinding, Input, inject } from '@angular/core';

@Directive({
  selector: '[appReveal]',
  standalone: true
})
export class RevealDirective implements AfterViewInit {
  private readonly element = inject(ElementRef<HTMLElement>);

  @Input() revealDelay = 0;
  @Input() revealOrigin: 'bottom' | 'left' | 'right' | 'scale' = 'bottom';

  @HostBinding('style.--reveal-delay.ms')
  protected get delayMs(): number {
    return this.revealDelay;
  }

  @HostBinding('attr.data-reveal-origin')
  protected get origin(): string {
    return this.revealOrigin;
  }

  ngAfterViewInit(): void {
    const target = this.element.nativeElement;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            target.classList.add('is-visible');
            observer.unobserve(target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -6% 0px' }
    );

    observer.observe(target);
  }
}
