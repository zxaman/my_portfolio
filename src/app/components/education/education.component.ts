import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { TimelineModule } from 'primeng/timeline';
import { ChipModule } from 'primeng/chip';

export interface Education {
  degree: string;
  institution: string;
  year: string;
  duration: string;
  description: string;
  grade?: string;
  subjects?: string[];
  icon: string;
  color: string;
}

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule, CardModule, TimelineModule, ChipModule],
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.scss']
})
export class EducationComponent implements OnInit {
  @ViewChild('educationSection', { static: true }) educationSection!: ElementRef;

  educationData: Education[] = [
    {
      degree: 'Bachelor of Computer Science',
      institution: 'University/College Name',
      year: '2019-2023',
      duration: '4 Years',
      description: 'Completed Bachelor\'s degree in Computer Science with focus on software development, algorithms, and data structures. Gained comprehensive knowledge in programming fundamentals and modern software engineering practices.',
      grade: 'CGPA: 8.5/10',
      subjects: ['Data Structures', 'Algorithms', 'Database Management', 'Software Engineering', 'Web Development', 'Object-Oriented Programming'],
      icon: 'pi-graduation-cap',
      color: '#3b82f6'
    },
    {
      degree: 'Higher Secondary (12th)',
      institution: 'School Name',
      year: '2017-2019',
      duration: '2 Years',
      description: 'Completed higher secondary education with specialization in Science stream (PCM - Physics, Chemistry, Mathematics). Strong foundation in mathematics and logical thinking.',
      grade: 'Percentage: 85%',
      subjects: ['Physics', 'Chemistry', 'Mathematics', 'English', 'Computer Science'],
      icon: 'pi-book',
      color: '#10b981'
    },
    {
      degree: 'Secondary School (10th)',
      institution: 'School Name',
      year: '2015-2017',
      duration: '2 Years',
      description: 'Completed secondary education with excellent academic performance. Developed strong analytical and problem-solving skills.',
      grade: 'Percentage: 90%',
      subjects: ['Mathematics', 'Science', 'Social Studies', 'English', 'Hindi'],
      icon: 'pi-home',
      color: '#8b5cf6'
    }
  ];

  certifications = [
    {
      name: 'Full Stack Web Development',
      issuer: 'Online Platform',
      year: '2023',
      icon: 'pi-verified'
    },
    {
      name: 'Angular Certification',
      issuer: 'Google/Angular',
      year: '2023',
      icon: 'pi-shield'
    },
    {
      name: 'JavaScript ES6+',
      issuer: 'Online Learning Platform',
      year: '2022',
      icon: 'pi-star'
    },
    {
      name: 'Node.js Development',
      issuer: 'Online Platform',
      year: '2022',
      icon: 'pi-check-circle'
    }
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

    if (this.educationSection?.nativeElement) {
      observer.observe(this.educationSection.nativeElement);
    }
  }
}