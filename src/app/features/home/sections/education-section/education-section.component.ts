import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EDUCATION_BLOCKS } from '../../../../shared/data/portfolio.data';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';

@Component({
  selector: 'app-education-section',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './education-section.component.html',
  styleUrl: './education-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EducationSectionComponent {
  protected readonly blocks = EDUCATION_BLOCKS;
}
