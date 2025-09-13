import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { ChipModule } from 'primeng/chip';
import { ProgressBarModule } from 'primeng/progressbar';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, CardModule, ButtonModule, ChipModule, ProgressBarModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent implements OnInit {
  @ViewChild('aboutSection', { static: true }) aboutSection!: ElementRef;

  personalInfo = {
    name: 'Aman Kumar',
    title: 'Full Stack Software Engineer',
    location: 'India',
    email: 'aman.kumar@example.com',
    phone: '+91 XXXXXXXXXX',
    experience: '2+ Years',
    projects: '15+ Projects',
    clients: '10+ Happy Clients'
  };

  interests = [
    { name: 'Web Development', icon: 'pi-code' },
    { name: 'Problem Solving', icon: 'pi-cog' },
    { name: 'Technology', icon: 'pi-desktop' },
    { name: 'Innovation', icon: 'pi-lightbulb' },
    { name: 'Learning', icon: 'pi-book' },
    { name: 'Open Source', icon: 'pi-github' }
  ];

  qualities = [
    {
      title: 'Problem Solver',
      description: 'I love breaking down complex problems into manageable solutions',
      icon: 'pi-search-plus',
      progress: 90
    },
    {
      title: 'Team Player',
      description: 'Collaborative approach to achieve common goals',
      icon: 'pi-users',
      progress: 85
    },
    {
      title: 'Fast Learner',
      description: 'Quick to adapt to new technologies and methodologies',
      icon: 'pi-bolt',
      progress: 95
    },
    {
      title: 'Detail Oriented',
      description: 'Attention to detail ensures high-quality deliverables',
      icon: 'pi-eye',
      progress: 88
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

    if (this.aboutSection?.nativeElement) {
      observer.observe(this.aboutSection.nativeElement);
    }
  }

  downloadResume() {
    // Implementation for resume download
    console.log('Download resume clicked');
  }

  scrollToContact() {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}