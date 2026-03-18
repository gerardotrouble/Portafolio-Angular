import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CONTACT_LINKS, HERO_STATS, HERO_TECH_STACK } from '../../../../shared/data/portfolio.data';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroSectionComponent {
  protected readonly techStack = HERO_TECH_STACK;
  protected readonly stats = HERO_STATS;
  protected readonly contactLinks = CONTACT_LINKS;
}
