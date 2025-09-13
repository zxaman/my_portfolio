import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { TimelineModule } from 'primeng/timeline';
import { ChipModule } from 'primeng/chip';
import { ButtonModule } from 'primeng/button';

export interface Experience {
  title: string;
  company: string;
  location: string;
  period: string;
  duration: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  achievements?: string[];
  type: 'full-time' | 'part-time' | 'internship' | 'freelance';
  icon: string;
  color: string;
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, CardModule, TimelineModule, ChipModule, ButtonModule],
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.scss']
})
export class ExperienceComponent implements OnInit {
  @ViewChild('experienceSection', { static: true }) experienceSection!: ElementRef;

  experiences: Experience[] = [
    {
      title: 'Full Stack Software Engineer',
      company: 'TechCorp Solutions',
      location: 'India',
      period: 'Jan 2023 - Present',
      duration: '1+ Years',
      description: 'Working as a Full Stack Software Engineer developing modern web applications using Angular, React, Node.js, and cloud technologies.',
      responsibilities: [
        'Developed and maintained web applications using Angular and React',
        'Built RESTful APIs and microservices using Node.js and Express',
        'Collaborated with cross-functional teams to deliver high-quality software',
        'Implemented responsive UI components and optimized application performance',
        'Participated in code reviews and mentored junior developers'
      ],
      technologies: ['Angular', 'React', 'Node.js', 'Express', 'MongoDB', 'MySQL', 'AWS', 'Git', 'Docker'],
      achievements: [
        'Improved application performance by 40% through code optimization',
        'Successfully delivered 5+ projects within deadlines',
        'Reduced bug reports by 35% through implementing testing strategies'
      ],
      type: 'full-time',
      icon: 'pi-briefcase',
      color: '#3b82f6'
    },
    {
      title: 'Frontend Developer',
      company: 'WebDev Agency',
      location: 'India',
      period: 'Jun 2022 - Dec 2022',
      duration: '7 Months',
      description: 'Focused on frontend development creating responsive and interactive user interfaces for various client projects.',
      responsibilities: [
        'Developed responsive web interfaces using HTML5, CSS3, and JavaScript',
        'Implemented modern frontend frameworks like Angular and React',
        'Collaborated with designers to translate mockups into functional interfaces',
        'Optimized websites for performance and SEO',
        'Maintained and updated existing client websites'
      ],
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Angular', 'Bootstrap', 'SCSS', 'Git'],
      achievements: [
        'Delivered 10+ responsive websites for various clients',
        'Achieved 95+ Google Lighthouse scores for performance',
        'Reduced website loading time by 50% on average'
      ],
      type: 'full-time',
      icon: 'pi-desktop',
      color: '#10b981'
    },
    {
      title: 'Software Development Intern',
      company: 'StartupTech',
      location: 'India',
      period: 'Jan 2022 - May 2022',
      duration: '5 Months',
      description: 'Gained hands-on experience in full-stack development while working on real-world projects and learning industry best practices.',
      responsibilities: [
        'Assisted in developing web applications using modern technologies',
        'Participated in daily standups and agile development processes',
        'Fixed bugs and implemented new features under senior guidance',
        'Learned and applied software engineering best practices',
        'Contributed to documentation and testing efforts'
      ],
      technologies: ['JavaScript', 'Node.js', 'Express', 'MongoDB', 'HTML', 'CSS', 'Git'],
      achievements: [
        'Successfully completed 3 major features during internship',
        'Received positive feedback from team leads',
        'Offered full-time position upon completion'
      ],
      type: 'internship',
      icon: 'pi-user',
      color: '#8b5cf6'
    }
  ];

  workStats = [
    { label: 'Years of Experience', value: '2+', icon: 'pi-calendar' },
    { label: 'Projects Completed', value: '15+', icon: 'pi-check-circle' },
    { label: 'Technologies Mastered', value: '10+', icon: 'pi-cog' },
    { label: 'Happy Clients', value: '8+', icon: 'pi-heart' }
  ];

  ngOnInit() {
    this.observeSection();
  }

  observeSection() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      });
    }, { threshold: 0.1 });

    if (this.experienceSection?.nativeElement) {
      observer.observe(this.experienceSection.nativeElement);
    }
  }

  getTypeLabel(type: string): string {
    switch (type) {
      case 'full-time': return 'Full-time';
      case 'part-time': return 'Part-time';
      case 'internship': return 'Internship';
      case 'freelance': return 'Freelance';
      default: return type;
    }
  }

  getTypeColor(type: string): string {
    switch (type) {
      case 'full-time': return '#3b82f6';
      case 'part-time': return '#10b981';
      case 'internship': return '#8b5cf6';
      case 'freelance': return '#f59e0b';
      default: return '#6b7280';
    }
  }
}