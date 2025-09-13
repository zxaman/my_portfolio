import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, ButtonModule, RippleModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent implements OnInit {
  displayText = '';
  fullText = 'Full Stack Developer';
  typingSpeed = 100;
  currentIndex = 0;

  roles = [
    'Full Stack Software Engineer',
    'Frontend Developer',
    'Backend Developer',
    'Software Developer'
  ];
  currentRoleIndex = 0;

  ngOnInit() {
    this.startTypingEffect();
  }

  startTypingEffect() {
    this.typeText();
  }

  typeText() {
    const currentRole = this.roles[this.currentRoleIndex];
    
    if (this.currentIndex < currentRole.length) {
      this.displayText = currentRole.substring(0, this.currentIndex + 1);
      this.currentIndex++;
      setTimeout(() => this.typeText(), this.typingSpeed);
    } else {
      setTimeout(() => this.eraseText(), 2000);
    }
  }

  eraseText() {
    if (this.currentIndex > 0) {
      this.displayText = this.roles[this.currentRoleIndex].substring(0, this.currentIndex - 1);
      this.currentIndex--;
      setTimeout(() => this.eraseText(), 50);
    } else {
      this.currentRoleIndex = (this.currentRoleIndex + 1) % this.roles.length;
      setTimeout(() => this.typeText(), 500);
    }
  }

  scrollToContact() {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  scrollToProjects() {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  downloadResume() {
    // This will be implemented to download the resume PDF
    console.log('Download resume clicked');
  }
}