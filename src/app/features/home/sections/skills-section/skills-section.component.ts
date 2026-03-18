import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SKILL_GROUPS } from '../../../../shared/data/portfolio.data';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';

@Component({
  selector: 'app-skills-section',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './skills-section.component.html',
  styleUrl: './skills-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SkillsSectionComponent {
  protected readonly skillGroups = SKILL_GROUPS;
}
