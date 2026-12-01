
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Proficiency } from '../proficiency';

@Component({
  selector: 'app-directives',
  imports: [FormsModule],
  templateUrl: './directives.html',
  styleUrl: './directives.css'
})
export class Directives {

  showProjects = true;

  projects = [
    {
      name: 'Personal CV Website',
      tech: 'Angular'
    },
    {
      name: 'Quiz Game',
      tech: 'JavaScript'
    },
    {
      name: 'Portfolio Landing Page',
      tech: 'HTML and CSS'
    }
  ];

  selectedLevel = 'All';

  proficiencies: Proficiency[] = [
    { tool: 'Visual Studio Code', level: 'Advanced' },
    { tool: 'HTML and CSS', level: 'Intermediate' },
    { tool: 'JavaScript', level: 'Intermediate' },
    { tool: 'Angular CLI', level: 'Beginner' }
  ];

  toggleProjects() {
    this.showProjects = !this.showProjects;
  }

  filteredProficiencies() {
    if (this.selectedLevel === 'All') {
      return this.proficiencies;
    }

    return this.proficiencies.filter(
      item => item.level === this.selectedLevel
    );
  }
}
