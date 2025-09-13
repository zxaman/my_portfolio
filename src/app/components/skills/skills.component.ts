import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProgressBarModule } from 'primeng/progressbar';
import { ChipModule } from 'primeng/chip';
import { CardModule } from 'primeng/card';

export interface Skill {
  name: string;
  level: number;
  category: string;
  icon: string;
  color: string;
}

export interface SkillCategory {
  name: string;
  icon: string;
  skills: Skill[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, ProgressBarModule, ChipModule, CardModule],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss']
})
export class SkillsComponent implements OnInit {
  @ViewChild('skillsSection', { static: true }) skillsSection!: ElementRef;

  skillCategories: SkillCategory[] = [
    {
      name: 'Frontend Development',
      icon: 'pi-desktop',
      skills: [
        { name: 'Angular', level: 90, category: 'Frontend', icon: 'pi-spin', color: '#dd0031' },
        { name: 'React', level: 85, category: 'Frontend', icon: 'pi-sync', color: '#61dafb' },
        { name: 'JavaScript', level: 88, category: 'Frontend', icon: 'pi-code', color: '#f7df1e' },
        { name: 'TypeScript', level: 85, category: 'Frontend', icon: 'pi-code', color: '#3178c6' },
        { name: 'HTML5', level: 95, category: 'Frontend', icon: 'pi-code', color: '#e34c26' },
        { name: 'CSS3', level: 90, category: 'Frontend', icon: 'pi-palette', color: '#1572b6' },
        { name: 'Bootstrap', level: 80, category: 'Frontend', icon: 'pi-palette', color: '#7952b3' }
      ]
    },
    {
      name: 'Backend Development',
      icon: 'pi-server',
      skills: [
        { name: 'Node.js', level: 85, category: 'Backend', icon: 'pi-server', color: '#339933' },
        { name: 'Express.js', level: 80, category: 'Backend', icon: 'pi-sitemap', color: '#000000' },
        { name: 'REST APIs', level: 88, category: 'Backend', icon: 'pi-link', color: '#02569b' },
        { name: 'GraphQL', level: 70, category: 'Backend', icon: 'pi-share-alt', color: '#e10098' },
        { name: 'Java', level: 75, category: 'Backend', icon: 'pi-coffee', color: '#ed8b00' }
      ]
    },
    {
      name: 'Database & Cloud',
      icon: 'pi-database',
      skills: [
        { name: 'MongoDB', level: 82, category: 'Database', icon: 'pi-database', color: '#47a248' },
        { name: 'MySQL', level: 78, category: 'Database', icon: 'pi-table', color: '#4479a1' },
        { name: 'AWS', level: 70, category: 'Cloud', icon: 'pi-cloud', color: '#ff9900' },
        { name: 'Docker', level: 65, category: 'Tools', icon: 'pi-box', color: '#2496ed' },
        { name: 'Git', level: 90, category: 'Tools', icon: 'pi-git', color: '#f05032' }
      ]
    }
  ];

  tools = [
    'VS Code', 'Postman', 'Figma', 'Chrome DevTools', 'GitHub', 
    'Jenkins', 'Jira', 'Slack', 'Trello', 'Notion'
  ];

  ngOnInit() {
    this.observeSection();
  }

  observeSection() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
          this.animateProgressBars();
        }
      });
    }, { threshold: 0.1 });

    if (this.skillsSection?.nativeElement) {
      observer.observe(this.skillsSection.nativeElement);
    }
  }

  animateProgressBars() {
    setTimeout(() => {
      const progressBars = document.querySelectorAll('.skill-progress p-progressbar');
      progressBars.forEach((bar, index) => {
        setTimeout(() => {
          bar.classList.add('animate-progress');
        }, index * 100);
      });
    }, 300);
  }

  getSkillLevelText(level: number): string {
    if (level >= 90) return 'Expert';
    if (level >= 80) return 'Advanced';
    if (level >= 70) return 'Intermediate';
    if (level >= 60) return 'Beginner';
    return 'Learning';
  }
}