import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { MenubarModule } from 'primeng/menubar';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule, MenubarModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  isScrolled = false;
  isMobileMenuOpen = false;

  menuItems: MenuItem[] = [
    {
      label: 'Home',
      icon: 'pi pi-home',
      routerLink: ['/'],
      fragment: 'home'
    },
    {
      label: 'About',
      icon: 'pi pi-user',
      routerLink: ['/'],
      fragment: 'about'
    },
    {
      label: 'Skills',
      icon: 'pi pi-star',
      routerLink: ['/'],
      fragment: 'skills'
    },
    {
      label: 'Education',
      icon: 'pi pi-book',
      routerLink: ['/'],
      fragment: 'education'
    },
    {
      label: 'Experience',
      icon: 'pi pi-briefcase',
      routerLink: ['/'],
      fragment: 'experience'
    },
    {
      label: 'Projects',
      icon: 'pi pi-code',
      routerLink: ['/'],
      fragment: 'projects'
    },
    {
      label: 'Contact',
      icon: 'pi pi-envelope',
      routerLink: ['/'],
      fragment: 'contact'
    }
  ];

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.pageYOffset > 100;
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  scrollToSection(fragment: string) {
    const element = document.getElementById(fragment);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    this.isMobileMenuOpen = false;
  }

  downloadResume() {
    // This will be implemented to download the resume PDF
    console.log('Download resume clicked');
  }
}