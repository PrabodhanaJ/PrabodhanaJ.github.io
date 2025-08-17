import { Component } from '@angular/core';
import { 
  trigger, 
  state, 
  style, 
  transition, 
  animate 
} from '@angular/animations';
import { CommonModule } from '@angular/common';
import { PROJECTS } from '../../data/project-data';

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
  animations: [
        trigger('expandCollapse', [
      state('collapsed', style({ 
        height: '0', 
        opacity: 0,
        padding: '0',
        margin: '0'
      })),
      state('expanded', style({ 
        height: '*', 
        opacity: 1,
        padding: '*',
        margin: '*'
      })),
      transition('collapsed => expanded', [
        animate('300ms ease-out')
      ]),
      transition('expanded => collapsed', [
        animate('300ms ease-in')
      ])
    ]),
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('500ms ease-in', style({ opacity: 1 }))
      ])
    ])
  ]
})
export class Projects {
 activeIndex: number | null = null;
  projects = PROJECTS; // Load projects from external file

  toggleWork(index: number) {
    if (this.activeIndex === index) {
      this.activeIndex = null;
    } else {
      this.activeIndex = index;
    }
  }
}

