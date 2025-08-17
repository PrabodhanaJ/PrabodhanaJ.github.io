
import { CommonModule } from '@angular/common';
import { Component, OnInit, ChangeDetectorRef, AfterViewInit } from '@angular/core';
import { 
  trigger, 
  state, 
  style, 
  animate, 
  transition 
} from '@angular/animations';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrls: ['./hero.css'],
  animations: [
    trigger('typeName', [
      state('void', style({ width: '0' })),
      state('*', style({ width: '*' })),
      transition('void => *', [
        animate('2s steps(40, end)')
      ])
    ]),
    trigger('typeTitle', [
      state('void', style({ width: '0' })),
      state('*', style({ width: '*' })),
      transition('void => *', [
        animate('1.5s steps(40, end)')
      ])
    ]),
    trigger('fadeIn', [
      state('void', style({ opacity: 0 })),
      state('*', style({ opacity: 1 })),
      transition('void => *', [
        animate('0.5s ease-in')
      ])
    ])
  ]
})
export class Hero implements OnInit, AfterViewInit {
  techStack = [
    { name: 'Angular' },
    { name: 'Java' },
    { name: 'Python' },
    { name: 'AI/ML' },
    { name: 'Spring Boot' }
  ];

  // Animation states
  animationStates = {
    name: 'void',
    title: 'void',
    description: 'void',
    cta: 'void'
  };

  // Full text content
  fullName = 'Hi, I\'m Jeewantha Prabodhana';
  fullTitle = 'Computer Engineer & Full-Stack Developer';

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    // Initial state setup
  }

  ngAfterViewInit() {
    this.startAnimations();
  }

  startAnimations() {
    // Start name animation
    setTimeout(() => {
      this.animationStates.name = '*';
      this.cdr.detectChanges();
      
      // Start title animation after name completes
      setTimeout(() => {
        this.animationStates.title = '*';
        this.cdr.detectChanges();
        
        // Show description after title completes
        setTimeout(() => {
          this.animationStates.description = '*';
          this.cdr.detectChanges();
          
          // Show CTA after description appears
          setTimeout(() => {
            this.animationStates.cta = '*';
            this.cdr.detectChanges();
          }, 500);
        }, 500);
      }, 2000); // Match with name animation duration
    }, 0);
  }
}