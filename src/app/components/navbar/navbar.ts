import { Component, HostListener } from '@angular/core';
import { Scroll } from '../../services/scroll';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
// constructor(private scrollService: Scroll) {}

//   scrollTo(section: string) {
//     this.scrollService.scrollTo(section);
//   }

//   activeSection = 'home';

//   @HostListener('window:scroll', ['$event'])
//   onWindowScroll() {
//     const sections = ['home', 'about', 'projects', 'experience', 'contact'];
//     for (const section of sections) {
//       const element = document.getElementById(section);
//       if (element) {
//         const rect = element.getBoundingClientRect();
//         if (rect.top <= 100 && rect.bottom >= 100) {
//           this.activeSection = section;
//           break;
//         }
//       }
//     }
//   }

activeSection = 'home';

  constructor(private scrollService: Scroll) {}

  // Fixed HostListener syntax
  @HostListener('window:scroll')
  onWindowScroll() {
    const sections = ['home', 'about', 'projects', 'experience', 'contact'];
    const scrollPosition = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    
    for (const section of sections) {
      const element = document.getElementById(section);
      if (element) {
        const offset = element.offsetTop - 100;
        const height = element.offsetHeight;
        
        if (scrollPosition >= offset && scrollPosition < offset + height) {
          this.activeSection = section;
          break;
        }
      }
    }
  }

  scrollTo(section: string): void {
    this.scrollService.scrollTo(section);
  }
}
