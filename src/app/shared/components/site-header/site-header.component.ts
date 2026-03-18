import { ChangeDetectionStrategy, Component, HostListener, inject, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { ThemeService } from '../../../core/services/theme.service';
import { NAV_ITEMS } from '../../data/portfolio.data';

@Component({
  selector: 'app-site-header',
  standalone: true,
  imports: [NgClass],
  templateUrl: './site-header.component.html',
  styleUrl: './site-header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SiteHeaderComponent {
  protected readonly navItems = NAV_ITEMS;
  protected readonly isMenuOpen = signal(false);
  protected readonly themeService = inject(ThemeService);
  protected readonly scrollProgress = signal(0);

  constructor() {
    this.updateProgress();
  }

  protected toggleMenu(): void {
    this.isMenuOpen.update((value) => !value);
  }

  protected closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  @HostListener('window:scroll')
  @HostListener('window:resize')
  protected updateProgress(): void {
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = documentHeight > 0 ? (scrollTop / documentHeight) * 100 : 0;
    this.scrollProgress.set(Math.max(0, Math.min(100, progress)));
  }
}
