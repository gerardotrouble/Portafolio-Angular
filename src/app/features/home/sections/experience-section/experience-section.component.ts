import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EXPERIENCE } from '../../../../shared/data/portfolio.data';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';

@Component({
  selector: 'app-experience-section',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './experience-section.component.html',
  styleUrl: './experience-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExperienceSectionComponent {
  protected readonly experience = EXPERIENCE;
}
