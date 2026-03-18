import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { PROJECTS } from '../../../../shared/data/portfolio.data';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-projects-section',
  standalone: true,
  imports: [RevealDirective, NgClass],
  templateUrl: './projects-section.component.html',
  styleUrl: './projects-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectsSectionComponent {
  protected readonly projects = PROJECTS;
  protected readonly activeIndex = signal(0);
  protected readonly activeProject = computed(() => this.projects[this.activeIndex()]);

  protected selectProject(index: number): void {
    this.activeIndex.set(index);
  }

  protected prevProject(): void {
    this.activeIndex.update((index) => (index === 0 ? this.projects.length - 1 : index - 1));
  }

  protected nextProject(): void {
    this.activeIndex.update((index) => (index === this.projects.length - 1 ? 0 : index + 1));
  }
}
