import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { ChipModule } from 'primeng/chip';
import { DialogModule } from 'primeng/dialog';
import { TagModule } from 'primeng/tag';

export interface Project {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  technologies: string[];
  features: string[];
  challenges: string[];
  outcomes: string[];
  demoUrl?: string;
  sourceUrl?: string;
  imageUrl?: string;
  category: 'web' | 'mobile' | 'fullstack' | 'frontend' | 'backend';
  status: 'completed' | 'ongoing' | 'planning';
  duration: string;
  year: string;
  teamSize?: number;
  role: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, CardModule, ButtonModule, ChipModule, DialogModule, TagModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent implements OnInit {
  @ViewChild('projectsSection', { static: true }) projectsSection!: ElementRef;

  selectedProject: Project | null = null;
  projectDialogVisible = false;
  activeFilter = 'all';

  projects: Project[] = [
    {
      id: '1',
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce platform built with Angular frontend and Node.js backend. Features include user authentication, product catalog, shopping cart, payment integration, and admin dashboard. Implemented responsive design and optimized performance for smooth user experience.',
      shortDescription: 'Full-stack e-commerce platform with payment integration and admin dashboard.',
      technologies: ['Angular', 'Node.js', 'Express', 'MongoDB', 'Stripe API', 'JWT', 'Bootstrap'],
      features: [
        'User authentication and authorization',
        'Product catalog with search and filtering',
        'Shopping cart and wishlist functionality',
        'Secure payment processing with Stripe',
        'Order management and tracking',
        'Admin dashboard for inventory management',
        'Responsive design for all devices'
      ],
      challenges: [
        'Implementing secure payment processing',
        'Managing complex state in shopping cart',
        'Optimizing database queries for performance',
        'Ensuring responsive design across devices'
      ],
      outcomes: [
        'Successfully deployed with 99.9% uptime',
        'Reduced page load time by 40%',
        'Achieved 95% user satisfaction rating',
        'Processing 100+ orders daily'
      ],
      demoUrl: 'https://demo-ecommerce.example.com',
      sourceUrl: 'https://github.com/aman/ecommerce-platform',
      imageUrl: 'assets/images/ecommerce-project.jpg',
      category: 'fullstack',
      status: 'completed',
      duration: '4 months',
      year: '2023',
      teamSize: 3,
      role: 'Full Stack Developer'
    },
    {
      id: '2',
      title: 'Task Management App',
      description: 'A collaborative task management application built with React and Node.js. Features real-time updates, team collaboration, project tracking, and deadline management. Implemented drag-and-drop functionality and integrated notifications.',
      shortDescription: 'Collaborative task management app with real-time updates and team features.',
      technologies: ['React', 'Node.js', 'Socket.io', 'PostgreSQL', 'Express', 'JWT', 'Material-UI'],
      features: [
        'Real-time collaboration with Socket.io',
        'Drag-and-drop task management',
        'Team member assignment and permissions',
        'Project timeline and milestone tracking',
        'Email notifications and reminders',
        'Dashboard with analytics and reporting',
        'Mobile-responsive interface'
      ],
      challenges: [
        'Implementing real-time synchronization',
        'Managing complex user permissions',
        'Optimizing performance with large datasets',
        'Creating intuitive drag-and-drop interface'
      ],
      outcomes: [
        'Improved team productivity by 35%',
        'Reduced project completion time by 25%',
        'Successfully onboarded 50+ teams',
        'Maintained 99.5% system reliability'
      ],
      demoUrl: 'https://demo-taskmanager.example.com',
      sourceUrl: 'https://github.com/aman/task-manager',
      imageUrl: 'assets/images/task-manager-project.jpg',
      category: 'fullstack',
      status: 'completed',
      duration: '3 months',
      year: '2023',
      teamSize: 2,
      role: 'Lead Developer'
    },
    {
      id: '3',
      title: 'Weather Dashboard',
      description: 'A responsive weather dashboard application built with Angular. Integrates with multiple weather APIs to provide current conditions, forecasts, and weather maps. Features location-based services and customizable widgets.',
      shortDescription: 'Weather dashboard with forecasts, maps, and customizable widgets.',
      technologies: ['Angular', 'TypeScript', 'Weather APIs', 'Chart.js', 'Google Maps API', 'PWA'],
      features: [
        'Current weather conditions and forecasts',
        'Interactive weather maps',
        'Location-based weather detection',
        'Customizable dashboard widgets',
        'Weather alerts and notifications',
        'Historical weather data charts',
        'Progressive Web App (PWA) support'
      ],
      challenges: [
        'Integrating multiple weather APIs',
        'Handling geolocation and permissions',
        'Creating responsive chart visualizations',
        'Implementing offline functionality'
      ],
      outcomes: [
        'Achieved 98% accuracy in weather predictions',
        'Served 1000+ daily active users',
        'Reduced API response time by 50%',
        'Implemented offline mode with 90% functionality'
      ],
      demoUrl: 'https://demo-weather.example.com',
      sourceUrl: 'https://github.com/aman/weather-dashboard',
      imageUrl: 'assets/images/weather-project.jpg',
      category: 'frontend',
      status: 'completed',
      duration: '2 months',
      year: '2022',
      teamSize: 1,
      role: 'Frontend Developer'
    },
    {
      id: '4',
      title: 'Blog Management System',
      description: 'A content management system for blogs built with MEAN stack. Features include rich text editor, media management, SEO optimization, and analytics dashboard. Supports multiple authors and content scheduling.',
      shortDescription: 'CMS for blogs with rich editor, media management, and analytics.',
      technologies: ['Angular', 'Node.js', 'Express', 'MongoDB', 'TinyMCE', 'AWS S3', 'Google Analytics'],
      features: [
        'Rich text editor with media embedding',
        'Multi-author support and role management',
        'Content scheduling and publishing',
        'SEO optimization tools',
        'Analytics and performance tracking',
        'Media library with cloud storage',
        'Comment moderation system'
      ],
      challenges: [
        'Implementing rich text editor functionality',
        'Managing file uploads and media storage',
        'Optimizing SEO and page loading speeds',
        'Creating flexible role-based permissions'
      ],
      outcomes: [
        'Increased content creation efficiency by 60%',
        'Improved SEO rankings by 40%',
        'Supported 20+ content creators',
        'Achieved 95% content delivery success rate'
      ],
      demoUrl: 'https://demo-blog.example.com',
      sourceUrl: 'https://github.com/aman/blog-cms',
      imageUrl: 'assets/images/blog-project.jpg',
      category: 'fullstack',
      status: 'completed',
      duration: '3 months',
      year: '2022',
      teamSize: 2,
      role: 'Full Stack Developer'
    },
    {
      id: '5',
      title: 'Portfolio Website',
      description: 'A personal portfolio website built with Angular 20 and PrimeNG. Features responsive design, smooth animations, and modern UI components. Showcases projects, skills, and professional experience with an elegant design.',
      shortDescription: 'Personal portfolio website with modern design and smooth animations.',
      technologies: ['Angular 20', 'PrimeNG', 'SCSS', 'TypeScript', 'Responsive Design'],
      features: [
        'Responsive and modern design',
        'Smooth scroll animations',
        'Project showcase with details',
        'Skills visualization',
        'Contact form with validation',
        'Mobile-first approach',
        'SEO optimized'
      ],
      challenges: [
        'Creating smooth animations and transitions',
        'Ensuring cross-browser compatibility',
        'Optimizing performance and loading times',
        'Implementing responsive design patterns'
      ],
      outcomes: [
        'Achieved 100% Google Lighthouse performance score',
        'Fully responsive across all devices',
        'Modern and professional appearance',
        'Fast loading and smooth user experience'
      ],
      demoUrl: 'https://aman-portfolio.example.com',
      sourceUrl: 'https://github.com/aman/portfolio-website',
      imageUrl: 'assets/images/portfolio-project.jpg',
      category: 'frontend',
      status: 'ongoing',
      duration: '1 month',
      year: '2024',
      teamSize: 1,
      role: 'Frontend Developer'
    }
  ];

  filteredProjects: Project[] = [];
  projectCategories = [
    { label: 'All Projects', value: 'all', count: 0 },
    { label: 'Full Stack', value: 'fullstack', count: 0 },
    { label: 'Frontend', value: 'frontend', count: 0 },
    { label: 'Backend', value: 'backend', count: 0 },
    { label: 'Web Apps', value: 'web', count: 0 },
    { label: 'Mobile', value: 'mobile', count: 0 }
  ];

  ngOnInit() {
    this.updateCategoryCounts();
    this.filterProjects('all');
    this.observeSection();
  }

  updateCategoryCounts() {
    this.projectCategories.forEach(category => {
      if (category.value === 'all') {
        category.count = this.projects.length;
      } else {
        category.count = this.projects.filter(p => p.category === category.value).length;
      }
    });
  }

  filterProjects(category: string) {
    this.activeFilter = category;
    if (category === 'all') {
      this.filteredProjects = [...this.projects];
    } else {
      this.filteredProjects = this.projects.filter(project => project.category === category);
    }
  }

  openProjectDialog(project: Project) {
    this.selectedProject = project;
    this.projectDialogVisible = true;
  }

  closeProjectDialog() {
    this.projectDialogVisible = false;
    this.selectedProject = null;
  }

  getStatusSeverity(status: string): 'success' | 'warning' | 'info' {
    switch (status) {
      case 'completed': return 'success';
      case 'ongoing': return 'warning';
      case 'planning': return 'info';
      default: return 'info';
    }
  }

  getStatusLabel(status: string): string {
    switch (status) {
      case 'completed': return 'Completed';
      case 'ongoing': return 'Ongoing';
      case 'planning': return 'Planning';
      default: return status;
    }
  }

  observeSection() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      });
    }, { threshold: 0.1 });

    if (this.projectsSection?.nativeElement) {
      observer.observe(this.projectsSection.nativeElement);
    }
  }

  trackByProjectId(index: number, project: Project): string {
    return project.id;
  }

  get completedProjectsCount(): number {
    return this.projects.filter(p => p.status === 'completed').length;
  }
}